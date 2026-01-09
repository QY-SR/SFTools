<template>
  <div class="tool-inner">
    <textarea v-model="input" placeholder="输入内容..." style="width:100%; height:120px;"></textarea>
    <div style="margin: 10px 0; display: flex; gap: 10px;">
      <button @click="encode" style="flex:1; padding:10px; background:var(--primary); color:white; border:none; border-radius:4px;">加密 (Encode)</button>
      <button @click="decode" style="flex:1; padding:10px; background:#10b981; color:white; border:none; border-radius:4px;">解密 (Decode)</button>
    </div>
    <textarea v-model="output" readonly placeholder="结果..." style="width:100%; height:120px; background:#f1f5f9;"></textarea>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const input = ref('')
const output = ref('')

const encode = () => {
  try { output.value = btoa(unescape(encodeURIComponent(input.value))) }
  catch (e) { alert('加密失败：内容包含非法字符') }
}
const decode = () => {
  try { output.value = decodeURIComponent(escape(atob(input.value))) }
  catch (e) { alert('解密失败：无效的 Base64 格式') }
}
</script>