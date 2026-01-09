<template>
  <div class="tool-inner">
    <p>请输入 3x3 矩阵数值：</p>
    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:5px; max-width:200px; margin: 0 auto;">
      <input v-for="(n, i) in 9" :key="i" v-model.number="matrix[i]" type="number" style="width:50px; text-align:center;" />
    </div>
    <button @click="calcDet" style="width:100%; margin-top:15px; padding:10px; background:var(--primary); color:white; border:none; border-radius:4px;">计算行列式 (Determinant)</button>
    <p v-if="result !== null" style="text-align:center; font-weight:bold; margin-top:10px;">结果: {{ result }}</p>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
const matrix = reactive(new Array(9).fill(0))
const result = ref(null)

const calcDet = () => {
  const m = matrix
  // Sarrus法则计算3x3行列式
  result.value = m[0]*m[4]*m[8] + m[1]*m[5]*m[6] + m[2]*m[3]*m[7] - m[2]*m[4]*m[6] - m[1]*m[3]*m[8] - m[0]*m[5]*m[7]
}
</script>