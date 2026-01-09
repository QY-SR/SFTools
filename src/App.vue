<script setup>
import { ref, computed } from 'vue'
// 导入所有 6 个组件
import EmailGen from './components/EmailGen.vue'
import TextCleaner from './components/TextCleaner.vue'
import ProfitCalc from './components/ProfitCalc.vue'
import Base64Tool from './components/Base64Tool.vue'
import MatrixCalc from './components/MatrixCalc.vue'
import EquationSolver from './components/EquationSolver.vue'
import AiCheck from './components/AiDetector.vue'

const currentToolId = ref(null)

const tools = [
  { id: 'aicheck', name: '论文ai率查重', icon: '🔍', desc: '快速进行论文AI率查重', comp: AiCheck },
  { id: 'email-gen', name: '邮件模版生成', icon: '📧', desc: '外贸开发信、商务感谢信生成', comp: EmailGen },
  { id: 'text-clean', name: '文本数据去重', icon: '🧹', desc: '列表去重与格式化处理', comp: TextCleaner },
  { id: 'profit-calc', name: '跨境利润核算', icon: '💰', desc: '汇率换算与各平台扣点计算', comp: ProfitCalc },
  { id: 'base64', name: 'Base64 加解密', icon: '🔐', desc: '支持文本与 Base64 编码互转', comp: Base64Tool },
  { id: 'matrix', name: '矩阵计算器', icon: '🔢', desc: '3x3 矩阵行列式快速计算', comp: MatrixCalc },
  { id: 'equation', name: '二元一次方程', icon: '📐', desc: '快速求解线性方程组', comp: EquationSolver }
]

const activeTool = computed(() => tools.find(t => t.id === currentToolId.value))
const activeComponent = computed(() => activeTool.value?.comp)
</script>

<template>
  <div class="app-container">
    <header class="navbar" @click="currentToolId = null" style="cursor:pointer">
      <div class="logo">🚀 SmartTool<span class="suffix">.pro</span></div>
      <div class="contact">技术支持：admin@yourdomain.com</div>
    </header>

    <main class="content">
      <transition name="fade" mode="out-in">
        <div v-if="!currentToolId" key="home">
          <section class="hero">
            <h1>全能效率工具箱</h1>
            <p>基于企业邮箱背书的专业数字化工具</p>
          </section>

          <div class="tool-grid">
            <div v-for="tool in tools" :key="tool.id" class="tool-card" @click="currentToolId = tool.id">
              <div class="tool-icon">{{ tool.icon }}</div>
              <h3>{{ tool.name }}</h3>
              <p>{{ tool.desc }}</p>
              <span class="enter-tag">立即使用 →</span>
            </div>
          </div>
        </div>

        <div v-else key="tool" class="tool-wrapper">
          <div class="tool-nav">
            <button @click="currentToolId = null" class="btn-back">← 返回工具列表</button>
            <span class="tool-title">{{ activeTool.name }}</span>
          </div>
          <div class="tool-window">
            <component :is="activeComponent"></component>
          </div>
        </div>
      </transition>
    </main>

    <footer class="site-footer">
      <p>&copy; 2026 YourCompany. 使用企业邮箱注册可解锁高级功能。</p>
    </footer>
  </div>
</template>

<style>
/* 这里放置之前提供的 CSS 样式，确保没有重复的 <style> 块 */
.tool-grid { 
  display: grid; 
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
  gap: 20px; 
  padding-bottom: 50px;
}
.tool-window {
  background: white;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #eee;
}
/* ... 其他样式 ... */
</style>