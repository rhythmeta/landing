<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue"
import { Dices, ChartNoAxesColumn, Search, ArrowRight, Download } from "@lucide/vue"
import ClientPhone from "./ClientPhone.vue"
import SourceLink from "./SourceLink.vue"
import { products, type Product, type Scene } from "../products"
const props = defineProps<{ app: Product; detail?: boolean }>()
const info = products[props.app]
const mai = props.app === "maimaid"
const scenes = [
  { id: "best", title: "Best 50 分析", icon: ChartNoAxesColumn },
  { id: "search", title: mai ? "成绩查询" : "曲库检索", icon: Search },
  { id: "random", title: "随机选曲", icon: Dices },
] as const
const active = ref<Scene>(mai ? "best" : "search")
const replay = ref(0)
const playSearch = ref(false)
function selectScene(scene: Scene) {
  playSearch.value = scene === active.value && scene === "search"
  active.value = scene
  replay.value++
}
const demo = ref<HTMLElement>()
const visible = ref(false)
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { threshold: 0.18 },
  )
  observer.observe(demo.value!)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <section :id="detail ? 'overview' : app" class="showcase" :class="{ golden: !mai, detail }">
    <div class="shell showcase-grid">
      <div class="product-heading">
        <div class="eyebrow">{{ info.game }}</div>
        <component :is="detail ? 'h1' : 'h2'"
          ><img :src="'/' + app + '-icon.png'" alt="" />{{ app }}</component
        >
        <p>{{ info.description }}</p>
      </div>
      <div class="choices" :id="detail ? 'screens' : undefined">
        <div class="tabs">
          <button
            v-for="item in scenes"
            :key="item.id"
            :aria-pressed="active === item.id"
            @click="selectScene(item.id)"
          >
            <component :is="item.icon" />{{ item.title }}
          </button>
        </div>
        <p>{{ info[active] }}</p>
        <div v-if="detail" class="actions">
          <a href="#download" class="btn primary"> <Download :size="18" />获取应用 </a>
          <SourceLink :app="app" />
        </div>
        <RouterLink v-else :to="'/' + app" class="link"
          >了解 {{ app }} 与下载
          <ArrowRight :size="19" />
        </RouterLink>
      </div>
      <div class="interactive" ref="demo">
        <ClientPhone v-if="visible" :key="replay" :app="app" :scene="active" :play-search="playSearch" />
      </div>
    </div>
  </section>
</template>
