<script setup lang="ts">
import { Download } from "@lucide/vue"
import FeatureSection from "../components/FeatureSection.vue"
import Showcase from "../components/Showcase.vue"
import type { Product } from "../products"
defineProps<{ app: Product }>()
</script>
<template>
  <main id="top">
    <Showcase :app="app" detail />
    <FeatureSection :app="app" />
    <section id="download">
      <h2>获取 {{ app }}</h2>
      <p>Android 10 及以上版本，或 iOS 26 及以上版本。<br />以下为最新构建，安装 IPA 前需要自行签名。</p>
      <div class="actions">
        <a
          v-for="platform in ['android', 'ios']"
          :key="platform"
          class="btn secondary"
          :href="'https://rhythmeta.org/get' + app + '?platform=' + platform"
          ><Download :size="18" />{{ platform === "ios" ? "iOS · IPA" : "Android · APK" }}</a
        >
      </div>
    </section>
  </main>
</template>
