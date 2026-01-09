<template>
  <div class="tool-wrapper">
    <div class="glass-card main-panel">
      <div class="tool-header">
        <div class="title-info">
          <h3>🤖 AI 内容原创性检测</h3>
          <p>基于多维语义指纹扫描技术</p>
        </div>
        <div class="pro-badge">PRO 2.6</div>
      </div>

      <div class="input-section">
        <textarea v-model="text" placeholder="粘贴文本进行深度扫描..."></textarea>
        <div class="stats">字符数: {{ text.length }}</div>
      </div>

      <button @click="handleDetect" :disabled="isAnalyzing || text.length < 50" class="btn-primary">
        {{ isAnalyzing ? '正在扫描指纹库...' : '开始深度分析' }}
      </button>

      <transition name="slide-up">
        <div v-if="result" class="result-card" :class="riskClass">
          <div class="score-display">
            <div class="circle-box">
              <span class="num">{{ result.score }}%</span>
              <span class="lab">AIGC疑似率</span>
            </div>
            <div class="verdict-box">
              <h4>{{ result.verdict }}</h4>
              <p>指纹编码: {{ result.hash }}</p>
            </div>
          </div>

          <div class="ratio-viz">
            <div class="bar-labels">
              <span>高危: {{ result.highRatio }}%</span>
              <span>中危: {{ result.midRatio }}%</span>
              <span>安全: {{ result.lowRatio }}%</span>
            </div>
            <div class="bar-track">
              <div class="bar high" :style="{ width: result.highRatio + '%' }"></div>
              <div class="bar mid" :style="{ width: result.midRatio + '%' }"></div>
              <div class="bar low" :style="{ width: result.lowRatio + '%' }"></div>
            </div>
          </div>

          <button @click="downloadPDF" :disabled="isExporting" class="btn-outline">
            {{ isExporting ? '报告生成中...' : '📄 下载专业 PDF 报告' }}
          </button>
        </div>
      </transition>
    </div>

    <div style="display: none;">
      <div id="pdf-template" class="pdf-container">
        <div class="pdf-header">
          <div class="pdf-brand">
            <h2>SmartTool <span>Analytics</span></h2>
            <p>rn.sanrenfun.com/tools/</p>
          </div>
          <div class="pdf-qr">
            <qrcode-vue :value="'https://rn.sanrenfun.com/tools/'" :size="50" level="H" />
            <p>扫码验证</p>
          </div>
        </div>

        <h1 class="report-title">AIGC 疑似率检测鉴定书</h1>

        <div class="pdf-metrics-hero" :class="riskClass">
          <div class="hero-item">
            <label>AIGC 总体疑似率</label>
            <div class="v">{{ result?.score }}%</div>
          </div>
          <div class="hero-item">
            <label>鉴定等级</label>
            <div class="v">{{ result?.verdict }}</div>
          </div>
        </div>

        <div class="pdf-dimension-bar">
          <div class="dim">语义丰富度: <strong>[{{ result?.analysis?.semantic }}]</strong></div>
          <div class="dim">标点指纹密度: <strong>[{{ result?.analysis?.punctuation }}]</strong></div>
          <div class="dim">句式复杂度: <strong>[{{ result?.analysis?.complexity }}]</strong></div>
        </div>

        <div class="pdf-distribution">
          <div class="dist-header">▌ 疑似度分布详情 (Distribution)</div>
          <div class="dist-grid">
            <div class="dist-card red">
              <label>高度疑似占比</label>
              <div class="num">{{ result?.highRatio }}%</div>
            </div>
            <div class="dist-card orange">
              <label>中度疑似占比</label>
              <div class="num">{{ result?.midRatio }}%</div>
            </div>
            <div class="dist-card green">
              <label>低度疑似占比</label>
              <div class="num">{{ result?.lowRatio }}%</div>
            </div>
          </div>
        </div>


        <div class="pdf-footer">
          官方验证地址: rn.sanrenfun.com/tools/ | 联系邮箱: qysr@sanrenfun.com
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import html2pdf from 'html2pdf.js';
import QrcodeVue from 'qrcode.vue';

const text = ref('');
const isAnalyzing = ref(false);
const isExporting = ref(false);
const result = ref(null);

const riskClass = computed(() => {
  if (!result.value) return '';
  const s = result.value.score;
  return s > 65 ? 'risk-high' : s > 35 ? 'risk-mid' : 'risk-low';
});

const handleDetect = async () => {
  isAnalyzing.value = true;
  result.value = null;
  try {
    const res = await fetch('http://localhost:3000/api/detect-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: text.value })
    });
    result.value = await res.json();
  } catch (e) {
    alert('检测异常');
  } finally {
    isAnalyzing.value = false;
  }
};

const downloadPDF = () => {
  isExporting.value = true;
  setTimeout(() => {
    const el = document.getElementById('pdf-template');
    el.parentElement.style.display = 'block';
    const opt = {
      margin: 10,
      filename: `Report-${result.value.hash}.pdf`,
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(el).save().then(() => {
      el.parentElement.style.display = 'none';
      isExporting.value = false;
    });
  }, 500);
};
</script>

<style scoped>
/* 前端 UI 样式 */
.tool-wrapper { padding: 20px; max-width: 700px; margin: 0 auto; font-family: sans-serif; }
.glass-card { background: white; border-radius: 20px; padding: 30px; border: 1px solid #eee; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
.tool-header { display: flex; justify-content: space-between; margin-bottom: 20px; }
.pro-badge { background: #111; color: white; padding: 4px 10px; border-radius: 6px; font-size: 10px; font-weight: bold; }

textarea { width: 100%; height: 220px; padding: 15px; border: 1px solid #e2e8f0; border-radius: 12px; font-size: 16px; outline: none; box-sizing: border-box; }
.btn-primary { width: 100%; padding: 15px; background: #4f46e5; color: white; border: none; border-radius: 10px; font-weight: bold; cursor: pointer; margin-top: 15px; }

/* 结果面板 */
.result-card { margin-top: 25px; padding: 20px; border-radius: 15px; background: #f8fafc; border-left: 5px solid #cbd5e1; }
.score-display { display: flex; align-items: center; gap: 20px; margin-bottom: 20px; }
.circle-box { width: 70px; height: 70px; border: 4px solid #4f46e5; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.circle-box .num { font-size: 18px; font-weight: bold; }
.circle-box .lab { font-size: 8px; color: #64748b; }

/* 占比条 */
.ratio-viz { margin: 15px 0; }
.bar-labels { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 5px; font-weight: bold; }
.bar-track { display: flex; height: 10px; border-radius: 5px; overflow: hidden; background: #eee; }
.bar.high { background: #ef4444; }
.bar.mid { background: #f59e0b; }
.bar.low { background: #10b981; }

.risk-high { border-color: #ef4444; }
.risk-mid { border-color: #f59e0b; }
.risk-low { border-color: #10b981; }

/* PDF 样式 */
.pdf-container { background: white; padding: 40px; color: #1e293b; }
.pdf-header { display: flex; justify-content: space-between; border-bottom: 2px solid #111; padding-bottom: 10px; }
.report-title { text-align: center; margin: 30px 0; font-size: 26px; }
.pdf-metrics-hero { display: flex; background: #f1f5f9; border-radius: 10px; margin-bottom: 20px; }
.hero-item { flex: 1; padding: 20px; }
.hero-item .v { font-size: 24px; font-weight: bold; }

.pdf-dimension-bar { display: flex; justify-content: space-around; background: #f8fafc; padding: 12px; font-size: 10px; margin-bottom: 20px; }
.dist-grid { display: flex; gap: 15px; margin-top: 10px; }
.dist-card { flex: 1; padding: 15px; border-radius: 8px; background: #f8fafc; border-bottom: 3px solid #ddd; }
.dist-card.red { border-color: #ef4444; }
.dist-card.orange { border-color: #f59e0b; }
.dist-card.green { border-color: #10b981; }
.dist-card .num { font-size: 20px; font-weight: bold; }

.evidence-box { background: #fafafa; border: 1px solid #eee; padding: 10px; font-size: 9px; line-height: 1.6; }
.pdf-footer { margin-top: 50px; text-align: center; font-size: 9px; color: #94a3b8; }
</style>