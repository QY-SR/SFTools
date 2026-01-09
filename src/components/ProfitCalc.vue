<template>
  <div class="tool-inner">
    <h3>利润快速核算</h3>
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <label>成本 (CNY): <input type="number" v-model="cost" /></label>
      <label>售价 (USD): <input type="number" v-model="price" /></label>
      <label>汇率 (USD/CNY): <input type="number" v-model="rate" /></label>
      <p style="font-size: 1.2rem; color: var(--primary); font-weight: bold;">
        预计利润: {{ (price * rate - cost).toFixed(2) }} CNY
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const cost = ref(0)
const price = ref(0)
const rate = ref(7.2)
</script>