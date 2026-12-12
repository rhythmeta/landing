<script setup lang="ts">
import { ref } from "vue"
import { products, type Product } from "../products"
import FeatureDemos from "./FeatureDemos.vue"

defineProps<{ app?: Product }>()
const selected = ref<Product>("maimaid")
</script>

<template>
  <section id="features" aria-labelledby="feature-title">
    <div class="shell">
      <div class="heading">
        <div>
          <div class="eyebrow">{{ app ? products[app].game : "RHYTHMETA" }}　/　FEATURES</div>
          <h2 id="feature-title">更多功能</h2>
        </div>
        <div v-if="!app" class="picker" role="group" aria-label="选择应用">
          <button
            v-for="(_, name) in products"
            :key="name"
            :aria-pressed="selected === name"
            @click="selected = name"
          >
            <img :src="'/' + name + '-icon.png'" alt="" />{{ name }}
          </button>
        </div>
      </div>
      <FeatureDemos :app="app || selected" :key="app || selected" />
    </div>
  </section>
</template>

<style scoped>
#features {
  padding: clamp(58px, 7vw, 108px) 0;
  background: var(--subtle);
}
.heading,
.picker,
.picker button {
  display: flex;
  align-items: center;
}
.heading {
  justify-content: space-between;
  margin-bottom: 32px;
  gap: 20px;
  flex-wrap: wrap;
}
h2 {
  margin: 10px 0 0;
}
.picker {
  background: #e7edf7;
  padding: 5px;
  border-radius: 18px;
}
.picker button {
  padding: 10px 18px;
  font-size: 15px;
  font-weight: 650;
  gap: 10px;
  color: var(--muted);
  border-radius: 14px;
}
.picker button[aria-pressed="true"] {
  background: var(--panel);
  color: var(--ink);
  box-shadow: 0 2px 7px #223d6920;
}
.picker button:hover {
  color: var(--blue);
}
.picker img {
  width: 30px;
  border-radius: 26%;
}
@media (prefers-color-scheme: dark) {
  .picker {
    background: var(--page);
  }
  .picker button[aria-pressed="true"] {
    background: var(--line);
  }
}
@media (max-width: 620px) {
  .picker {
    width: 100%;
  }
  .picker button {
    flex: 1;
    justify-content: center;
    font-size: 13px;
    padding: 9px 4px;
    gap: 6px;
  }
  .picker img {
    width: 24px;
  }
}
</style>
