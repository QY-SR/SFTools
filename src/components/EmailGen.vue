<template>
  <div class="tool-inner">
    <h3>专业商务邮件模版库</h3>
    
    <div class="input-group" style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px; font-weight: bold; font-size: 0.9rem;">选择邮件场景：</label>
      <select v-model="selectedType" style="padding: 10px; width: 100%; border-radius: 6px; border: 1px solid #ddd; background: #fff;">
        <optgroup label="外贸/跨境专用">
          <option v-for="(val, key) in foreignTradeTemplates" :key="key" :value="key">
            {{ val.name }}
          </option>
        </optgroup>
        <optgroup label="国内职场/商务">
          <option v-for="(val, key) in domesticTemplates" :key="key" :value="key">
            {{ val.name }}
          </option>
        </optgroup>
      </select>
    </div>

    <div class="display-group">
      <label style="display: block; margin-bottom: 5px; font-weight: bold; font-size: 0.9rem;">邮件预览：</label>
      <textarea 
        v-model="content" 
        style="width: 100%; height: 280px; padding: 15px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.95rem; line-height: 1.6; color: #334155; background: #fcfcfc;"
      ></textarea>
    </div>

    <button @click="copyText" class="copy-btn">
      一键复制模版
    </button>
    
    <div class="tip-box">
      <p>💡 <strong>使用技巧：</strong></p>
      <ul>
        <li>修改括号 <strong>[ ]</strong> 中的内容。</li>
        <li>企业邮箱发送时，建议配合专业的<strong>邮件签名</strong>。</li>
        <li>如果你需要更专业的代写服务，请联系 <strong>admin@yourdomain.com</strong></li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

// 外贸模版
const foreignTradeTemplates = {
  inquiry: {
    name: "📦 英文：产品询价 (Inquiry)",
    text: "Subject: Inquiry about [产品名称] - [你的公司名]\n\nDear Sales Team,\n\nWe are a [公司性质] based in [城市]. We found your [产品名称] online and are interested in its specifications.\n\nPlease provide:\n1. Best price for [数量] units.\n2. Delivery time to [地点].\n3. Warranty terms.\n\nLooking forward to your reply.\n\nBest regards,\n[你的名字]"
  },
  thanks: {
    name: "🤝 英文：成交感谢信 (Order Thanks)",
    text: "Subject: Thank you for your order #[订单号]\n\nDear [客户名],\n\nWe have received your payment for order #[订单号]. Thank you for your trust in our products. \n\nWe will start the production immediately and keep you updated on the shipping status. If you have any questions, feel free to contact us via this email.\n\nBest regards,\n[你的名字]"
  }
}

// 国内模版
const domesticTemplates = {
  cooperation: {
    name: "🤝 中文：商务合作洽谈",
    text: "邮件主题：【合作咨询】关于[项目名称]的商务合作方案 - [你的公司/姓名]\n\n[对方姓名/职位] 您好：\n\n我是[公司名]的[你的名字]，很荣幸能通过邮件与您联系。我们公司专注于[业务领域]，并一直关注贵司在[对方业务]方面的成就。\n\n我们希望能在[具体合作点]上探讨合作的可能性，附件是我们初步的合作方案供您参考。\n\n如您感兴趣，不知近期是否方便安排一个简短的电话进一步沟通？期待您的回信。\n\n此致\n敬礼\n\n[你的名字]\n[联系电话]"
  },
  meeting: {
    name: "📅 中文：会议预约/约见",
    text: "邮件主题：关于[会议主题]的预约申请 - [公司名]\n\n[对方姓名] 您好：\n\n我是[公司名]的[你的名字]。基于近期我们在[具体项目]上的进展，希望能约您在[日期/本周]进行一次面对面（或远程视频）交流，时间预计需要[30-60]分钟。\n\n以下是我方便的时间段，请看哪个对您更合适：\n1. [时间段1]\n2. [时间段2]\n\n感谢您的关注，期待您的确认。\n\n[你的名字]\n[日期]"
  },
  resume: {
    name: "📧 中文：应聘/求职邮件",
    text: "邮件主题：应聘[职位名称] - [你的姓名] - [学校/原公司] - [工作年限]年经验\n\n尊贵的招聘经理/HR 您好：\n\n我从[招聘渠道]了解到贵公司正在招聘[职位名称]，我对该职位非常感兴趣。\n\n在[之前的工作/学校]中，我曾负责过[核心业绩1]、[核心业绩2]，具备了[核心技能]。附件是我的个人简历与作品集，希望能有机会参加贵公司的面试，进一步展示我的能力。\n\n感谢您在百忙之中查阅我的邮件。\n\n祝工作顺利！\n\n[你的姓名]\n[手机号]"
  }
}

// 合并所有模版方便查找
const allTemplates = { ...foreignTradeTemplates, ...domesticTemplates }

const selectedType = ref('inquiry')
const content = ref(allTemplates.inquiry.text)

watch(selectedType, (newVal) => {
  content.value = allTemplates[newVal].text
})

const copyText = () => {
  navigator.clipboard.writeText(content.value)
  alert('模版复制成功！')
}
</script>

<style scoped>
.copy-btn {
  margin-top: 15px;
  padding: 12px 24px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  width: 100%;
  font-weight: bold;
  font-size: 1rem;
}
.copy-btn:hover { background: #1d4ed8; }
.tip-box {
  margin-top: 20px;
  background: #f8fafc;
  padding: 15px;
  border-radius: 8px;
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.8;
}
.tip-box ul { padding-left: 20px; margin: 5px 0; }
</style>