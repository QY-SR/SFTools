<template>
  <div class="tool-inner">
    <p>求解：<br/>a1x + b1y = c1<br/>a2x + b2y = c2</p>
    <div style="display:grid; gap:10px;">
      <div>方程1：<input v-model.number="e.a1" style="width:40px"/>x + <input v-model.number="e.b1" style="width:40px"/>y = <input v-model.number="e.c1" style="width:40px"/></div>
      <div>方程2：<input v-model.number="e.a2" style="width:40px"/>x + <input v-model.number="e.b2" style="width:40px"/>y = <input v-model.number="e.c2" style="width:40px"/></div>
    </div>
    <button @click="solve" style="width:100%; margin-top:15px; padding:10px; background:var(--primary); color:white; border:none; border-radius:4px;">求解方程组</button>
    <p v-if="res" style="text-align:center; font-weight:bold; margin-top:10px; color:var(--primary);">{{ res }}</p>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
const e = reactive({ a1:0, b1:0, c1:0, a2:0, b2:0, c2:0 })
const res = ref('')

const solve = () => {
  const det = e.a1 * e.b2 - e.a2 * e.b1
  if (det === 0) { res.value = '无唯一解' }
  else {
    const x = (e.c1 * e.b2 - e.c2 * e.b1) / det
    const y = (e.a1 * e.c2 - e.a2 * e.c1) / det
    res.value = `结果：x = ${x.toFixed(2)}, y = ${y.toFixed(2)}`
  }
}
</script>