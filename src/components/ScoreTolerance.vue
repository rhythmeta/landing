<script setup lang="ts">
import { computed, ref } from "vue"

const ranks = [
  { name: "SS", score: 1000000 },
  { name: "SS+", score: 1005000 },
  { name: "SSS", score: 1007500 },
  { name: "SSS+", score: 1009000 },
]
const target = ref(ranks[2])
// Same independent judgement budgets as the Android ScoreToleranceCalculator.
const notes = 1500
const limits = computed(() => {
  const budget = (1010000 - target.value.score) * notes
  return [10000, 510000, 1010000].map((loss) => Math.min(notes, Math.floor(budget / loss)))
})
</script>

<template>
  <article class="calculator">
    <h3>容错计算器</h3>
    <p>切换目标评级，看看一张 1,500 个音符的谱面允许多少次判定失误。</p>
    <div class="rank-picker">
      <button
        v-for="rank in ranks"
        :key="rank.name"
        :aria-pressed="target.name === rank.name"
        @click="target = rank"
      >
        {{ rank.name }}
      </button>
    </div>
    <div class="limits" aria-live="polite">
      <div v-for="(label, i) in ['JUSTICE', 'ATTACK', 'MISS']" :key="label">
        <small>{{ label }}</small>
        <strong>{{ limits[i] }}</strong>
      </div>
    </div>
    <small
      >目标 ≥ {{ target.score.toLocaleString("en-US") }}。各项独立计算，其余均为 JUSTICE
      CRITICAL。</small
    >
  </article>
</template>

<style scoped>
.calculator {
  overflow: hidden;
  color: #fff;
  background: radial-gradient(ellipse at bottom left, #55413e, transparent 75%), #231f2c;
}
.calculator p {
  color: #d6defb;
}
.calculator small {
  font-size: 11px;
  color: #cbd4f7;
}
.rank-picker button {
  border-radius: 24px;
  background: #ffffff20;
  font-weight: 650;
  font-size: 14px;
  padding: 10px 15px;
}
.rank-picker button[aria-pressed="true"] {
  background: white;
  color: #182452;
}
.rank-picker,
.limits {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: space-between;
  margin: 20px 0;
}
.rank-picker button,
.limits div {
  flex: 1;
  text-align: center;
  padding-inline: 3px;
}
.limits {
  margin: 0 0 16px;
}
.limits div {
  background: #fff1;
  padding: 14px 0;
  border-radius: 14px;
}
.limits strong {
  display: block;
  font-size: 28px;
  margin-top: 4px;
}
.limits div:first-child strong {
  color: #ffcf70;
}
.limits div:nth-child(2) strong {
  color: #73e6b7;
}
</style>
