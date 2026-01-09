<template>
  <div class="tool-inner">
    <h3>文本去重工具</h3>
    <textarea v-model="rawText" placeholder="每行一个数据..." style="width: 100%; height: 150px;"></textarea>
    <button @click="clean" style="margin-top:10px; background: #10b981; color:white; border:none; padding:10px; border-radius:4px; cursor:pointer;">执行去重</button>
    <div v-if="result" style="margin-top:20px;">
      <p>结果：</p>
      <pre style="background:#f1f5f9; padding:10px; border-radius:4px;">{{ result }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const rawText = ref('')
const result = ref('')
const clean = () => {
  const lines = rawText.value.split('\n').map(l => l.trim()).filter(l => l !== '')
  result.value = [...new Set(lines)].join('\n')
}
</script>