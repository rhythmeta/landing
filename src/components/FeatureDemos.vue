<script setup lang="ts">
import { computed, ref } from "vue"
import { ArrowRight, ChevronDown, Cloud, Heart, Import, Award, ChartNoAxesCombined } from "@lucide/vue"
import { maimai, maimaiOld, newScores, oldScores } from "../clientSamples"
import type { Product } from "../products"
import ScoreTolerance from "./ScoreTolerance.vue"

const props = defineProps<{ app: Product }>()
const mai = props.app === "maimaid"
const recent = mai ? maimai : newScores
const older = mai ? maimaiOld : oldScores
const old = ref(false)
const recommendations = computed(() => {
  const songs = old.value ? older : recent
  const scores = mai
    ? old.value
      ? ["100.2834%", "100.3429%", "100.4132%"]
      : ["100.2184%", "100.3450%", "100.4561%"]
    : old.value
      ? ["1,007,850", "1,008,015", "1,008,460"]
      : ["1,007,620", "1,007,900", "1,008,250"]
  const gains = mai
    ? old.value
      ? [12, 9, 6]
      : [11, 8, 6]
    : old.value
      ? ["0.0024", "0.002", "0.0012"]
      : ["0.0028", "0.0022", "0.0016"]
  return songs.slice(0, 3).map((song, i) => ({ ...song, current: scores[i], gain: gains[i] }))
})
const showGrades = ref(true)
const table = [...recent, ...older].sort((a, b) => Number(b.constant) - Number(a.constant)).slice(0, 8)
const plates = mai
  ? [
      { name: "极牌", goal: "FC", done: 152 },
      { name: "将牌", goal: "SSS", done: 136 },
      { name: "神牌", goal: "AP", done: 87 },
      { name: "舞舞牌", goal: "FDX", done: 62 },
    ]
  : [
      { name: "Spirit", goal: "S", done: 156 },
      { name: "Tribute", goal: "SSS", done: 134 },
      { name: "Legend", goal: "AJ", done: 89 },
      { name: "Forever", goal: "金 FC", done: 72 },
    ]
const plate = ref(plates[0])
const total = 160
const favorites = ref([true, false, true])
const more = [
  mai
    ? {
        icon: Award,
        name: "段位认定",
        body: "按版本查看普通段位和真段位的考核曲目，对照完成情况安排下一轮练习。",
      }
    : {
        icon: ChartNoAxesCombined,
        name: "OVER POWER",
        body: "切换全曲和 HOT 新曲，按歌曲或谱面等级查看 OP 率和剩余 OP。",
      },
  {
    icon: Import,
    name: mai ? "成绩导入与同步" : "成绩导入",
    body: mai
      ? "从水鱼、落雪或 Otogame 导入已有成绩。国服档案还可将新成绩同步到水鱼和落雪。"
      : "从水鱼、落雪或 Otogame 导入历史成绩，打开单曲查看游玩记录和最佳分数。",
  },
  {
    icon: Cloud,
    name: "多档案与云备份",
    body: "日服、国际服和国服档案分别保存。成绩默认留在本机，换机前可手动创建云备份。",
  },
]
</script>

<template>
  <div class="grid" :class="{ amber: !mai }">
    <article>
      <div class="line">
        <h3>吃分推荐</h3>
        <div class="segments" role="group" aria-label="推荐范围">
          <button :aria-pressed="!old" @click="old = false">新曲</button>
          <button :aria-pressed="old" @click="old = true">旧曲</button>
        </div>
      </div>
      <p>对照当前成绩和目标评级，看看哪首歌最有机会提高 Rating。</p>
      <div class="suggestions" :key="String(old)">
        <div
          v-for="(song, i) in recommendations"
          :key="song.title"
          class="line row"
          :style="{ animationDelay: i * 65 + 'ms' }"
        >
          <div class="cover" :style="{ background: song.cover }" />
          <div class="song">
            <strong>{{ song.title }}</strong>
            <div>{{ song.current }} <ArrowRight :size="13" /> <b>目标 SSS+</b></div>
          </div>
          <div class="gain">
            <strong>+{{ song.gain }}</strong
            >定数 {{ song.constant }}
          </div>
        </div>
      </div>
    </article>

    <ScoreTolerance v-if="!mai" />

    <article>
      <div class="line">
        <h3>定数表</h3>
        <button
          class="toggle"
          role="switch"
          :aria-checked="showGrades"
          @click="showGrades = !showGrades"
        >
          成绩<i />
        </button>
      </div>
      <p>按定数查看谱面，叠加成绩标记，找出还没达标的曲目。也能整张导出分享。</p>
      <div class="tiles">
        <div
          v-for="(song, i) in table"
          :key="song.title"
          :style="{ background: song.cover }"
          :title="song.title"
          :aria-label="song.title"
        >
          <small>{{ song.constant }}</small>
          <b v-if="showGrades">{{ ["SSS+", "SSS", "SS+", "SSS"][i % 4] }}</b>
        </div>
      </div>
    </article>

    <article>
      <div class="line">
        <h3>牌子进度</h3>
        <label
          >{{ plate.name }}
          <ChevronDown :size="15" />
          <select v-model="plate" aria-label="牌子类型">
            <option v-for="item in plates" :key="item.name" :value="item">{{ item.name }}</option>
          </select>
        </label>
      </div>
      <p>按版本、难度和牌子类型统计完成度。只看未完成的谱面，逐首补齐。</p>
      <div class="meter">
        <div class="ring">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="43" />
            <circle cx="50" cy="50" r="43" pathLength="160" :stroke-dasharray="plate.done + ' 160'" />
          </svg>
          <strong>{{ Math.round((100 * plate.done) / total) }}%</strong>
        </div>
        <div class="metrics" aria-live="polite">
          <span
            >目标 <b>{{ plate.goal }}</b></span
          >
          <span
            >已完成 <b>{{ plate.done }}</b></span
          >
          <span
            >未完成 <b>{{ total - plate.done }}</b></span
          >
        </div>
      </div>
    </article>

    <article class="playlist">
      <div class="line">
        <h3>谱面收藏夹</h3>
        <small aria-live="polite">{{ favorites.filter(Boolean).length }} 首已收藏</small>
      </div>
      <p>把想练的谱面编成歌单，用 {{ mai ? "MMD2 分享码" : "CHMD1 链接" }}和朋友交换。</p>
      <div class="tracks">
        <button
          v-for="(song, i) in older.slice(0, 3)"
          :key="song.title"
          class="line track"
          :aria-pressed="favorites[i]"
          @click="favorites[i] = !favorites[i]"
        >
          <span class="cover" :style="{ background: song.cover }" />
          <strong>{{ song.title }}</strong>
          <Heart :size="18" :fill="favorites[i] ? 'currentColor' : 'none'" />
        </button>
      </div>
    </article>
    <article v-for="item in more" :key="item.name" class="summary">
      <h3><component :is="item.icon" :size="22" />{{ item.name }}</h3>
      <p>{{ item.body }}</p>
    </article>
  </div>
</template>

<style scoped>
.grid {
  --accent: #2162ee;
  --soft: #e9f1ff;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 20px;
  animation: arrive 0.38s both;
}

.amber {
  --accent: #995109;
  --soft: #fff1dc;
}

article {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  padding: clamp(20px, 2.1vw, 32px);
  background: var(--panel);
  border-radius: 26px;
  box-shadow:
    0 1px 3px #14275a0a,
    0 8px 28px #14275a05;
  min-width: 0;
}

@media (width > 1000px) {
  article:nth-child(-n + 2),
  .grid:not(.amber) article:not(.summary) {
    grid-column: span 3;
  }
}

.grid :deep(h3) {
  margin: 0;
  font-size: clamp(20px, 1.65vw, 26px);
  letter-spacing: -0.04em;
  display: flex;
  align-items: center;
  gap: 10px;
}

.grid :deep(p) {
  font-size: 15px;
  line-height: 1.75;
  margin: 12px 0 22px;
}

.line,
.segments,
.song div,
.meter,
.metrics span,
.toggle,
label {
  display: flex;
  align-items: center;
}

.line,
.metrics span {
  justify-content: space-between;
}

.segments {
  background: #edf1f7;
  border-radius: 13px;
  padding: 4px;
}

.segments button {
  border-radius: 10px;
  font-weight: 600;
  padding: 6px 14px;
  color: #58657a;
  font-size: 13px;
}

.segments button[aria-pressed="true"] {
  background: white;
  color: var(--accent);
  box-shadow: 0 1px 5px #192c5117;
}

.suggestions {
  display: grid;
  gap: 8px;
  margin-top: auto;
}

.row {
  padding: 11px 15px;
  background: #f5f8ff;
  border-radius: 16px;
  gap: 14px;
  animation: arrive 0.45s both;
}

.amber .row {
  background: #fff7eb;
}

.cover {
  width: 46px;
  aspect-ratio: 1;
  border-radius: 10px;
  flex: none;
}

.song {
  flex: 1;
  min-width: 0;
}

.song strong,
.track strong {
  font-size: 15px;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.song div,
.gain,
.playlist small,
.toggle {
  font-size: 12px;
  color: #5e6b83;
}

.song div {
  gap: 7px;
  margin-top: 4px;
}

.song b {
  color: #82540a;
  background: #ffedbc;
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 11px;
}

.gain {
  text-align: right;
}

.gain strong {
  display: block;
  color: #067c65;
  font-size: 18px;
  margin-bottom: 2px;
}

.toggle {
  gap: 7px;
  padding: 7px 0;
}

.toggle i {
  width: 35px;
  height: 21px;
  background: #c0c9d8;
  border-radius: 12px;
  padding: 3px;
}

.toggle i:before {
  display: block;
  content: "";
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: white;
  transition: transform 0.2s;
}

.toggle[aria-checked="true"] i {
  background: var(--accent);
}

.toggle[aria-checked="true"] i:before {
  transform: translateX(14px);
}

.tiles {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin: auto 0;
}

.tiles div {
  aspect-ratio: 1;
  border-radius: 12px;
  position: relative;
  box-shadow: inset 0 0 0 1px #9b50c950;
}

.tiles small,
.tiles b {
  position: absolute;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  padding: 4px 5px;
}

.tiles small {
  top: 0;
  left: 0;
  background: #312345db;
  color: white;
  border-radius: 11px 0 7px;
}

.tiles b {
  right: 0;
  bottom: 0;
  background: #ffe395;
  color: #633e00;
  border-radius: 7px 0 10px;
  animation: arrive 0.25s both;
}

label {
  position: relative;
  color: var(--accent);
  background: var(--soft);
  padding: 8px 12px;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  border-radius: 12px;
}

label:focus-within {
  outline: 2px solid;
}

select {
  position: absolute;
  inset: 0;
  opacity: 0;
  width: 100%;
  cursor: pointer;
}

.meter {
  margin: auto 0;
  gap: 8%;
  justify-content: center;
}

.ring {
  width: 46%;
  max-width: 155px;
  display: grid;
  place-items: center;
}

.ring svg,
.ring strong {
  grid-area: 1/1;
}

.ring svg {
  width: 100%;
  transform: rotate(-90deg);
  fill: none;
  stroke: var(--soft);
  stroke-width: 8;
}

.ring circle + circle {
  stroke: var(--accent);
  stroke-linecap: round;
  transition: stroke-dasharray 0.6s ease;
}

.ring strong {
  font-size: clamp(20px, 2vw, 31px);
  letter-spacing: -0.04em;
}

.metrics {
  display: grid;
  gap: 14px;
  flex: 1;
  color: #54617a;
  font-size: 13px;
}

.metrics b {
  color: var(--ink);
  font-size: 15px;
}

.tracks {
  margin: auto 0;
}

.track {
  padding: 8px 0;
  gap: 12px;
  width: 100%;
  text-align: left;
}

.track + .track {
  border-top: 1px solid #eaeff7;
}

.track strong {
  font-size: 13px;
}

.track svg {
  margin-left: auto;
  margin-right: 3px;
  flex: none;
  color: #98a6be;
}

.track[aria-pressed="true"] svg {
  color: #f3577b;
  animation: like 0.3s;
}

.track .cover {
  width: 36px;
  border-radius: 8px;
}

.summary h3 {
  font-size: 19px;
}

.summary h3 svg {
  color: var(--accent);
}

.summary p {
  margin-bottom: 0;
}

@media (prefers-color-scheme: dark) {
  .grid {
    --accent: var(--blue);
    --soft: #24395c;
  }

  .amber {
    --accent: #ffcc76;
    --soft: #453526;
  }

  .row,
  .segments {
    background: var(--subtle);
  }

  .amber .row {
    background: #29252a;
  }

  .segments button,
  .song div,
  .gain,
  .playlist small,
  .toggle,
  .metrics {
    color: var(--muted);
  }

  .segments button[aria-pressed="true"] {
    background: var(--line);
  }

  .gain strong {
    color: #5fe0be;
  }

  .song b {
    background: #513d20;
    color: #ffda89;
  }

  .track + .track {
    border-color: var(--line);
  }

  .toggle i {
    background: #536585;
  }
}

@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(9px);
  }
}

@keyframes like {
  50% {
    transform: scale(1.24);
  }
}

@media (max-width: 1000px) {
  .grid {
    gap: 14px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  article {
    grid-column: span 1;
  }

  .summary:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .row {
    padding: 10px;
    gap: 9px;
  }

  .song strong {
    font-size: 14px;
  }
}

@media (max-width: 720px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .row {
    gap: 8px;
  }

  .cover {
    width: 36px;
  }

  .gain strong {
    font-size: 15px;
  }

  .tiles {
    width: min(100%, 365px);
    align-self: center;
  }

  .meter {
    padding: 10px 0;
    max-width: 370px;
    width: 100%;
    align-self: center;
  }
}

@media (max-width: 390px) {
  article {
    padding: 16px;
  }

  .row {
    padding: 9px;
  }

  .song div,
  .gain,
  .song b {
    font-size: 10px;
    gap: 4px;
  }

  .segments button {
    padding-inline: 10px;
  }
}
</style>
