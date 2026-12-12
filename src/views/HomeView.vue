<script setup lang="ts">
import { ref } from "vue"
import { ArrowDown, ChevronLeft, ChevronRight, Mouse, ArrowUpRight } from "@lucide/vue"
import ClientPhone from "../components/ClientPhone.vue"
import Waves from "../components/Waves.vue"
import FeatureSection from "../components/FeatureSection.vue"
import Showcase from "../components/Showcase.vue"
import SourceLink from "../components/SourceLink.vue"
import { products } from "../products"
const slides = [
  ["best", "search"],
  ["search", "best"],
  ["random", "random"],
] as const
const slide = ref(0)
</script>
<template>
  <main id="top">
    <section class="hero">
      <Waves />
      <div class="shell stage">
        <div class="intro">
          <div class="eyebrow">
            <span class="equalizer"><i v-for="n in 7" :key="n" /></span> OPEN SOURCE RHYTHM TOOLS
          </div>
          <h1>记录每一拍，<br /><span>看见每次进步。</span></h1>
          <p>
            为 maimai DX 与 CHUNITHM 玩家打造的开源工具。<br />查歌、录分、分析
            Rating，在手机上轻松完成。
          </p>
          <div class="actions">
            <a class="btn primary" href="#capabilities">探索应用 <ArrowDown :size="20" /></a>
            <SourceLink />
          </div>
        </div>
        <div class="ensemble">
          <div class="orbit"></div>
          <div class="handset front">
            <ClientPhone :key="slide" app="maimaid" :scene="slides[slide][0]" />
          </div>
          <div class="handset rear">
            <ClientPhone :key="slide" app="chunithmd" :scene="slides[slide][1]" />
          </div>
          <svg class="note" viewBox="0 0 85 88">
            <defs>
              <linearGradient id="blue" x2=".9" y2="1">
                <stop stop-color="#9feaff" />
                <stop offset=".6" stop-color="#3386ff" />
                <stop offset="1" stop-color="#1c48ea" />
              </linearGradient>
            </defs>
            <path
              fill="url(#blue)"
              stroke="#ffffff80"
              stroke-width="1"
              d="M25 19Q25 13 32 12L73 4Q80 3 80 10V56C80 74 51 79 49 65Q47 51 69 49V25L36 32V68C36 88 3 89 4 74Q4 61 25 60Z"
            />
          </svg>
          <i class="spark s1" /><i class="spark s2" /><i class="spark s3" /><i class="spark s4" />
        </div>
        <div class="stage-foot">
          <a href="#capabilities"><Mouse :size="19" />向下探索</a>
          <div class="slides">
            <button aria-label="上一组演示" @click="slide = (slide + 2) % 3"><ChevronLeft /></button>
            <button
              v-for="(_, i) in slides"
              :key="i"
              :class="{ selected: slide === i }"
              :aria-label="['成绩与曲库', '查询与分析', '随机选曲'][i]"
              :aria-pressed="slide === i"
              @click="slide = i"
            >
              <i />
            </button>
            <button aria-label="下一组演示" @click="slide = (slide + 1) % 3"><ChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
    <div id="capabilities">
      <Showcase v-for="(_, app) in products" :key="app" :app="app" />
    </div>
    <FeatureSection />
    <section id="about" class="shell about">
      <div id="principles">
        <div class="eyebrow">ABOUT RHYTHMETA</div>
        <h2>从玩家出发，一起开源。</h2>
        <p>Rhythmeta 希望每位音游玩家都能用上简单、可靠的工具，不受语言和平台的限制。</p>
        <p>玩家最了解自己的需要。我们选择开源，让每个人都有机会参与创造，共同决定这些工具的发展方向。</p>
        <div class="actions">
          <SourceLink /><a class="link" href="https://dash.rhythmeta.org">Dashboard <ArrowUpRight /></a>
        </div>
      </div>
      <figure id="metamorph">
        <img loading="lazy" src="/metamorph/original.png" alt="抱着玩偶的 Rhythmeta 看板娘" />
        <figcaption>Metamorph　/　Rhythmeta 看板娘</figcaption>
      </figure>
    </section>
  </main>
</template>
