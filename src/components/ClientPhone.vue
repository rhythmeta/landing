<script setup lang="ts">
import { computed, ref, onBeforeUnmount } from "vue"
import {
  Dices,
  ChevronLeft,
  Share,
  Wifi,
  House,
  ScanLine,
  Search,
  Settings,
  LayoutGrid,
  ListFilter,
  ArrowDownWideNarrow,
  ArrowLeft,
  Share2,
} from "@lucide/vue"
import IosStatusBar from "./IosStatusBar.vue"
import SongCard from "./SongCard.vue"
import SongReels from "./SongReels.vue"
import type { Product, Scene } from "../products"
import { ratingBrush } from "../ratingBrush"
import { maimai, maimaiOld, catalog, newScores, oldScores } from "../clientSamples"
const props = defineProps<{ app: Product; scene: Scene; playSearch?: boolean }>()
const mai = computed(() => props.app === "maimaid")
const search = computed(() => props.scene === "search")
const old = ref(false)
const playerRating = computed(() => (mai.value ? 16313 : 16.25))
const random = computed(() => props.scene === "random")
const query = ref("")
let typing: number | undefined
function stopTyping() {
  window.clearInterval(typing)
}
function sampleSearch() {
  const demoTerm = mai.value ? "ATLAS" : "PEACE"
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    query.value = demoTerm
    return
  }
  typing = window.setInterval(() => {
    query.value = demoTerm.slice(0, query.value.length + 1)
    if (query.value === demoTerm) stopTyping()
  }, 170)
}
onBeforeUnmount(stopTyping)
const rows = computed(() => {
  if (props.scene === "best" && !mai.value) return old.value ? oldScores : newScores
  const songs = mai.value ? [...maimai, ...maimaiOld] : catalog
  const term = query.value.trim().toLowerCase()
  if (!term) return songs
  return songs.filter((song) =>
    [song.title, song.artist, song.subtitle].join(" ").toLowerCase().includes(term),
  )
})
const count = ref(3)
const spinning = ref(false)
const picks = ref<number[]>([])
const drawKey = ref(0)
const sections = computed(() => {
  if (props.scene === "best" && mai.value) {
    return [
      { title: "新曲 B15", songs: maimai },
      { title: "旧曲 B35", songs: maimaiOld },
    ]
  }
  const songs = random.value ? picks.value.map((index) => rows.value[index]) : rows.value
  return [{ title: random.value ? "抽选结果" : "", songs }]
})
if (props.playSearch && search.value) sampleSearch()
function draw(size: number) {
  count.value = size
  const pool = rows.value.map((_, i) => i)
  picks.value = Array.from(
    { length: size },
    () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0],
  )
  drawKey.value++
  spinning.value = true
}
if (random.value) draw(count.value)
const stats = computed(() =>
  mai.value
    ? [
        ["B50", "100.4280%", "93.42%", "2 ★"],
        ["B35", "100.4100%", "93.60%", "2 ★"],
        ["B15", "100.4700%", "93.00%", "2 ★"],
      ]
    : [
        ["B50", "1,007,940"],
        ["B30", "1,008,100"],
        ["N20", "1,007,700"],
      ],
)
</script>

<template>
  <div class="device" :class="{ chuni: !mai }">
    <div class="glass">
      <IosStatusBar v-if="mai" />
      <div v-else class="status" aria-hidden="true">
        <strong>10:36</strong><i />
        <span><small>5G</small><b class="signal" /> <Wifi /><b class="battery">76</b> </span>
      </div>
      <div
        class="screen"
        :class="{ 'has-dock': mai || search }"
        tabindex="0"
        role="region"
        :aria-label="app + ' 客户端演示'"
      >
        <div class="toolbar" aria-hidden="true">
          <span v-if="mai || !search">
            <ChevronLeft v-if="mai" />
            <ArrowLeft v-else />
          </span>
          <span v-if="search">
            <LayoutGrid />
            <ArrowDownWideNarrow v-if="mai" />
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round">
              <path d="M2 6h20M2 12h13M2 18h5" />
            </svg>
            <ListFilter />
          </span>
          <span v-else-if="random">
            <ListFilter />
          </span>
          <span v-else-if="mai"
            >ƒ(x)　
            <Share />
          </span>
          <span v-else>
            <ListFilter />
            <Share2 />
          </span>
        </div>
        <h3>{{ random ? "随机歌曲" : search ? (mai ? "成绩查询" : "歌曲") : "Best 表" }}</h3>
        <template v-if="random">
          <div class="segments">
            <button
              v-for="size in [3, 4]"
              :key="size"
              :aria-pressed="size === count"
              @click="draw(size)"
            >
              一次 {{ size }} 首
            </button>
          </div>
          <SongReels
            :key="drawKey"
            :songs="rows"
            :picks="picks"
            :spinning="spinning"
            @finish="spinning = false"
          />
          <button class="spin" @click="spinning ? (spinning = false) : draw(count)">
            <Dices />{{ spinning ? "直接跳过" : "立刻随机抽取" }}
          </button>
        </template>
        <div v-else-if="search" class="finder">
          <Search />
          <input
            v-model="query"
            @input="stopTyping"
            type="search"
            aria-label="检索示例曲目"
            placeholder="歌曲、艺术家、别名..."
          />
        </div>
        <template v-else>
          <div v-if="!mai" class="segments best-tabs">
            <button :aria-pressed="!old" @click="old = false">新曲</button>
            <button :aria-pressed="old" @click="old = true">旧曲</button>
          </div>
          <div class="summary">
            <div class="rating">
              <div>
                {{ mai ? "DX" : "玩家" }} Rating<strong
                  :style="{ backgroundImage: ratingBrush(app, playerRating, false) }"
                  >{{ playerRating.toLocaleString("en-US") }}</strong
                >
              </div>
              <div v-if="mai">旧曲　11,450<br />新曲　4,863<br />平均　326.3</div>
              <div v-else>B30　17.16<br />N20　14.88<br />平均　16.25</div>
            </div>
            <div class="bar"></div>
            <div class="ratio">
              <b>{{ mai ? "新曲 29.8%" : "N20 占比 36.6%" }}</b
              ><b>{{ mai ? "旧曲 70.2%" : "B30 占比 63.4%" }}</b>
            </div>
            <div class="stat" v-if="mai">
              <span /><span>平均达成率</span><span>DX 达成率</span><span>星数</span>
            </div>
            <div class="stat" v-else><span /><span>平均分数</span></div>
            <div v-for="row in stats" :key="row[0]" class="stat">
              <span v-for="(value, j) in row" :key="j">
                <b v-if="j === 3" class="stars">{{ value }}</b>
                <template v-else>{{ value }}</template>
              </span>
            </div>
          </div>
        </template>
        <template v-if="!spinning">
          <template v-for="section in sections" :key="section.title + query + old">
            <div v-if="section.title" class="section-title">{{ section.title }}</div>
            <div v-if="mai && random" class="mai-results">
              <SongCard
                v-for="(song, i) in section.songs"
                :key="song.title"
                :song="song"
                :style="{ animationDelay: i * 90 + 'ms' }"
              />
            </div>
            <div v-else class="songs" :class="{ catalog: !mai && (random || search), results: random }">
              <div
                v-for="(song, i) in section.songs"
                :key="song.title"
                class="song"
                :class="{ special: song.special }"
                :style="{ animationDelay: Math.min(i, 6) * 75 + 'ms' }"
              >
                <div class="jacket" :style="{ background: song.cover }" />
                <div class="info">
                  <strong>{{ song.title }}</strong>
                  <div class="score">
                    {{ song.subtitle }}
                    <b v-if="song.rating" class="rank">{{
                      mai || Number(song.subtitle.replace(/,/g, "")) >= 1009000 ? "SSS+" : "SSS"
                    }}</b>
                  </div>
                  <div v-if="song.rating" class="badges">
                    <small v-if="mai" :class="{ dx: !song.standard }">{{
                      song.standard ? "STD" : "DX"
                    }}</small>
                    <small v-if="mai" class="stars">{{ song.rating === "333" ? 2 : 1 }} ★</small>
                    <small :class="{ fc: song.badge === 'FC' }">{{ song.badge }}</small>
                  </div>
                </div>
                <div v-if="song.rating" class="value">
                  <strong :style="{ backgroundImage: ratingBrush(app, Number(song.rating)) }">{{
                    song.rating
                  }}</strong
                  >定数 {{ song.constant }}
                </div>
                <div v-else-if="!mai" class="version">
                  <b>MATE</b>
                  <div><i v-for="n in song.special ? 1 : 4" :key="n" /></div>
                </div>
              </div>
              <p v-if="!section.songs.length">没有匹配的示例曲目</p>
            </div>
          </template>
        </template>
      </div>
      <div v-if="mai || search" class="dock" aria-hidden="true">
        <div
          v-for="(icon, i) in [House, ScanLine, Search, Settings]"
          :key="i"
          :class="{ active: i === (search ? 2 : 0) }"
        >
          <component :is="icon" />{{ ["主页", "扫描", mai ? "搜索" : "歌曲", "设置"][i] }}
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.device {
  container-type: inline-size;
  width: 100%;
  aspect-ratio: 0.485;
  position: relative;
  border-radius: 16% / 7.8%;
  background: linear-gradient(
    125deg,
    #87898f,
    #fdfdfd 14%,
    #9c9da1 27%,
    #f7f7f8 48%,
    #777a83 68%,
    #eceef3 82%,
    #92939b
  );
  box-shadow:
    0 0 0 1px #767b89,
    inset 0 0 2px 1px #fff,
    2px 6px 9px #142e5b33,
    6px 27px 40px -10px #25417250;
}

.device:before,
.device:after {
  content: "";
  position: absolute;
  background: linear-gradient(#888, #e1e4eb 8%, #aaa 90%, #555);
  width: 1%;
  height: 11%;
  right: -1%;
  top: 30%;
  border-radius: 1px;
}

.device:after {
  right: auto;
  left: -1%;
  top: 24%;
  height: 7%;
  box-shadow: 0 17cqw #999;
}

.glass {
  display: flex;
  flex-direction: column;
  position: absolute;
  inset: 1.35cqw;
  border: 2.7cqw solid #090a0d;
  border-radius: 15.3cqw;
  overflow: clip;
  --screen-bg: #f3f3f8;
  --surface: #fff;
  --stat-bg: #f4f4f6;
  --secondary: #686872;
  --text: #101115;
  --status-height: 13.37cqw;
  --toolbar-gap: 1.6cqw;
  background: var(--screen-bg);
  color: var(--text);
  text-align: left;
  font-weight: 500;
  font-size: 3cqw;
  line-height: 1.3;
  --new: #ff6b6b;
  --old: #26bcb4;
  --tint: #007aff;
}

.glass svg {
  width: 5cqw;
  height: 5cqw;
  stroke-width: 2.5;
}

.status,
.status span,
.toolbar,
.toolbar span,
.finder,
.song,
.rating,
.ratio,
.dock {
  display: flex;
  align-items: center;
}

.status {
  position: absolute;
  inset: 0 0 auto;
  height: var(--status-height);
  z-index: 2;
  pointer-events: none;
  justify-content: space-between;
}

/* Fade the glass into the scrolling content without softening the status icons. */
.status::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0 0 -1.4cqw;
  background: linear-gradient(
    color-mix(in srgb, var(--screen-bg) 72%, transparent),
    color-mix(in srgb, var(--screen-bg) 43%, transparent) 78%,
    transparent
  );
  -webkit-backdrop-filter: blur(1.65cqw) saturate(1.55);
  backdrop-filter: blur(1.65cqw) saturate(1.55);
  mask-image: linear-gradient(black 74%, transparent);
}

.status i {
  position: absolute;
  background: #000;
  border-radius: 6cqw;
}

.status i:after {
  content: "";
  position: absolute;
  aspect-ratio: 1;
  border-radius: 100%;
  background: radial-gradient(at 60% 35%, #253458, #080911 45%);
}

.status span {
  gap: 1cqw;
}

.signal {
  width: 3.5cqw;
  height: 2.8cqw;
  background: linear-gradient(
    90deg,
    currentColor 18%,
    transparent 18% 26%,
    currentColor 26% 44%,
    transparent 44% 52%,
    currentColor 52% 70%,
    transparent 70% 78%,
    currentColor 78%
  );
  clip-path: polygon(
    0 68%,
    26% 68%,
    26% 48%,
    52% 48%,
    52% 23%,
    78% 23%,
    78% 0,
    100% 0,
    100% 100%,
    0 100%
  );
}

.toolbar {
  height: 12cqw;
  justify-content: space-between;
}

.toolbar span {
  background: var(--surface);
  border-radius: 7cqw;
  box-shadow: 0 0.6cqw 2cqw #0001;
  height: 10cqw;
  padding: 0 2.5cqw;
  gap: 3cqw;
  font-weight: 700;
  font-style: italic;
}

.toolbar span:last-child {
  margin-left: auto;
}

h3 {
  font-size: 7.7cqw;
  font-weight: 850;
  letter-spacing: -0.25cqw;
  margin: 2cqw 0;
}

.summary,
.songs {
  background: var(--surface);
  border-radius: 5cqw;
  overflow: hidden;
}

.summary {
  padding: 4cqw;
  color: var(--secondary);
}

.rating,
.ratio {
  justify-content: space-between;
}

.rating {
  font-size: 3.3cqw;
}

.rating strong {
  display: block;
  font-weight: 800;
  font-size: 9cqw;
  line-height: 1.1;
  letter-spacing: -0.45cqw;
}

.rating strong,
.value strong {
  width: fit-content;
  filter: brightness(0.72);
  background-clip: text;
  color: transparent;
}

.rating div + div {
  text-align: right;
  font-size: 2.9cqw;
  line-height: 1.5;
}

.bar {
  height: 1.65cqw;
  background: linear-gradient(90deg, var(--new) 29.8%, var(--old) 29.8%);
  border-radius: 2cqw;
  margin: 2.5cqw 0 1.2cqw;
  transform-origin: left;
  animation: fill 1.1s ease both;
}

.chuni .bar {
  background: linear-gradient(90deg, var(--new) 36.6%, var(--old) 36.6%);
}

.ratio {
  color: var(--new);
  margin-bottom: 2.5cqw;
  font-size: 2.75cqw;
}

.ratio b + b {
  color: var(--old);
}

.stat {
  display: flex;
  text-align: right;
  font-size: 2.8cqw;
  padding: 1cqw 2cqw;
  border-radius: 1.5cqw;
  font-variant-numeric: tabular-nums;
}

.stat span {
  flex: 1;
}

.stat span:first-child {
  text-align: left;
  flex: 0.48;
}

.stat span:nth-child(4) {
  flex: 0.5;
}

.stat + .stat {
  background: var(--stat-bg);
  margin-top: 0.8cqw;
}

.stat:nth-last-child(2) {
  background: color-mix(in srgb, var(--old) 11%, var(--surface));
}

.stat:last-child {
  background: color-mix(in srgb, var(--new) 11%, var(--surface));
}

.stat .stars {
  padding: 0.25cqw 0.85cqw;
  border-radius: 1cqw;
  background: rgb(25 104 57 / 14%);
}

.section-title {
  margin: 4.6cqw 3cqw 2cqw;
  font-size: 3.6cqw;
  color: var(--secondary);
  font-weight: 600;
}

.song {
  height: 21.4cqw;
  padding: 2cqw 3cqw;
  gap: 2.4cqw;
  position: relative;
  animation: rise 0.6s both;
}

.song:before {
  content: "";
  height: 66%;
  width: 1cqw;
  background: #ae54ec;
  border-radius: 1cqw;
}

.song + .song:after {
  content: "";
  position: absolute;
  inset: 0 0 auto 23cqw;
  height: 0.3cqw;
  background: #eee;
}

.jacket {
  width: 14cqw;
  aspect-ratio: 1;
  border-radius: 2.2cqw;
}

.info {
  flex: 1;
  min-width: 0;
  font-size: 2.65cqw;
  color: var(--secondary);
}

.info strong {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 3.55cqw;
  font-weight: 750;
  color: var(--text);
  margin-bottom: 0.55cqw;
}

.value strong {
  margin-left: auto;
  font-weight: 800;
}

.score,
.badges {
  display: flex;
  align-items: center;
  gap: 1.4cqw;
  white-space: nowrap;
}

.score {
  font-size: 3.3cqw;
  font-weight: 400;
}

.badges {
  margin-top: 1.1cqw;
  gap: 1cqw;
}

.rank,
.badges small {
  font-size: 2.8cqw;
  font-weight: 700;
  padding: 0.46cqw 1.18cqw;
  border-radius: 1.18cqw;
  color: #007aff;
  background: color-mix(in srgb, currentColor 14%, transparent);
}

.rank {
  background: rgb(255 217 0 / 14%);
  color: #8c5400;
}

.badges .dx {
  color: #ff9500;
}

.stars {
  color: #196839;
}

.badges .fc {
  color: #28ad55;
}

.chuni .badges small,
.chuni .rank {
  font-size: 2.15cqw;
}

.chuni .rank {
  color: #9e8700;
  background: #ffd90021;
}

.chuni .badges small {
  color: #a044dc;
}

.value {
  text-align: right;
  color: var(--secondary);
  font-size: 2.55cqw;
}

.value strong {
  display: block;
  font-size: 4.5cqw;
}

.finder {
  background: #e5e5eb;
  border-radius: 3.5cqw;
  height: 10.5cqw;
  gap: 1.5cqw;
  color: #777;
  padding: 0 3cqw;
  margin-bottom: 3cqw;
  font-size: 3.65cqw;
}

.finder input {
  font: inherit;
  color: var(--text);
  border: none;
  background: none;
  width: 90%;
}

.glass p {
  font: inherit;
  color: inherit;
}

.songs p {
  text-align: center;
  padding: 5cqw;
}

.segments,
.spin {
  display: flex;
  gap: 2cqw;
  justify-content: center;
  align-items: center;
}

.segments {
  margin: 2cqw auto;
  width: 75%;
  padding: 1cqw;
  background: #e1e1e8;
  border-radius: 2.5cqw;
}

.segments button {
  flex: 1;
  padding: 1.6cqw;
  font-weight: 600;
}

.segments button[aria-pressed="true"] {
  background: white;
  border-radius: 2cqw;
  box-shadow: 0 0.5cqw 1cqw #0001;
}

.spin {
  width: 82%;
  font-size: 4cqw;
  background: var(--tint);
  padding: 2.4cqw;
  color: white;
  border-radius: 8cqw;
  margin: 2.5cqw auto 0;
  font-weight: bold;
}

.device:not(.chuni) .spin + .section-title {
  margin-top: 2.5cqw;
}

.mai-results {
  display: grid;
  gap: 2cqw;
}

.results .jacket {
  animation: jacket-in 0.46s cubic-bezier(0.2, 0.85, 0.35, 1.32) both;
  animation-delay: inherit;
}

@keyframes jacket-in {
  from {
    opacity: 0;
    scale: 0.65;
    rotate: -6deg;
  }

  to {
    opacity: 1;
    scale: 1;
    rotate: 0deg;
  }
}

.screen {
  min-height: 0;
  flex: 1;
  scroll-padding-top: calc(var(--status-height) + 3cqw);
  overflow-y: auto;
  padding: calc(var(--status-height) + var(--toolbar-gap)) 4cqw 6cqw;
  scrollbar-width: none;
}

.screen.has-dock {
  padding-bottom: 23cqw;
  scroll-padding-bottom: 23cqw;
}

.dock {
  pointer-events: none;
  position: absolute;
  bottom: 3.5cqw;
  left: 4%;
  width: 92%;
  height: 15.5cqw;
  background: #ffffffa6;
  backdrop-filter: blur(2.4cqw) saturate(1.4);
  border: 0.4cqw solid white;
  border-radius: 10cqw;
  box-shadow: 0 2cqw 6cqw #0002;
  padding: 0.7cqw;
}

.dock div {
  text-align: center;
  font-weight: 600;
  font-size: 2.45cqw;
  flex: 1;
  padding: 1.8cqw 0;
}

.dock svg {
  display: block;
  margin: 0 auto 0.5cqw;
  width: 5.6cqw;
  height: 5.6cqw;
}

.active {
  border-radius: 8cqw;
  background: #85859020;
  color: var(--tint);
}

@media (prefers-color-scheme: dark) {
  .glass {
    --screen-bg: #08080b;
    --surface: #1c1c1e;
    --stat-bg: #29292e;
    --text: #f7f7fa;
    --secondary: #bbbcc5;
    --tint: #62adff;
    --new: #ff8787;
    --old: #55d8cf;
  }

  .rating strong,
  .value strong {
    filter: none;
  }

  .segments,
  .finder {
    background: #29292e;
    color: var(--secondary);
  }

  .finder input::placeholder {
    color: var(--secondary);
  }

  .segments button[aria-pressed="true"] {
    background: #48484e;
    color: var(--text);
  }

  .spin {
    background: #096cda;
  }

  .song + .song:after {
    background: #39393f;
  }

  .badges small {
    color: var(--tint);
  }

  .rank,
  .chuni .rank {
    color: #ffda73;
  }

  .badges .dx {
    color: #ffb64e;
  }

  .stars,
  .badges .stars,
  .badges .fc {
    color: #66dc95;
  }

  .chuni .badges small {
    color: #da9aff;
  }

  .dock {
    background: #222229a6;
    border-color: #ffffff38;
  }

  .active {
    background: #ffffff1f;
  }
}

@keyframes fill {
  from {
    transform: scaleX(0);
  }
}

@keyframes rise {
  from {
    transform: translateY(5cqw);
    opacity: 0;
  }
}
</style>
<style scoped src="./chunithmd.css"></style>
