<script setup lang="ts">
import type { Song } from "../clientSamples"
defineProps<{ song: Song }>()
</script>
<template>
  <div class="song-card" :class="{ remaster: song.remaster }">
    <div class="cover" :style="{ background: song.cover }" />
    <div class="text">
      <strong>{{ song.title }}</strong>
      <span>{{ song.artist }}</span>
    </div>
    <div class="metadata">
      <b :class="{ standard: song.standard, dual: song.dual }">{{ song.version }}</b>
      <div class="dots"><i v-if="song.remaster" class="extra" /><i /><i /><i /><i /></div>
    </div>
  </div>
</template>
<style scoped>
.song-card {
  --accent: #a447cf;
  display: flex;
  align-items: center;
  gap: 3.4cqw;
  height: 18.7cqw;
  padding: 0 3.4cqw;
  position: relative;
  background: color-mix(in srgb, var(--surface) 80%, transparent);
  border-radius: 3.5cqw;
  box-shadow: inset 0 0 0 0.25cqw color-mix(in srgb, var(--accent) 12%, transparent);
  animation: appear 0.48s ease both;
}
.remaster {
  --accent: #c999e9;
}
.song-card:before {
  content: "";
  position: absolute;
  left: 0;
  height: 8.8cqw;
  width: 1cqw;
  border-radius: 0.5cqw;
  background: var(--accent);
}
.cover {
  width: 12.8cqw;
  aspect-ratio: 1;
  border-radius: 2.9cqw;
  flex: none;
  animation: pop 0.45s both;
  animation-delay: inherit;
}
.text {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 0.7cqw;
}
.text strong,
.text span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.text strong {
  font-size: 3.55cqw;
  font-weight: 600;
}
.text span {
  font-size: 3cqw;
  font-weight: 400;
  color: var(--secondary);
}
.metadata {
  display: grid;
  justify-items: end;
  gap: 1cqw;
}
.metadata b {
  padding: 0.46cqw 1.2cqw;
  border-radius: 1cqw;
  font-size: 2.2cqw;
  background: #ff9500;
  color: #291a03;
}
.metadata .standard {
  background: #007aff;
  color: white;
}
.metadata .dual {
  background: linear-gradient(102deg, #007aff 49%, #ff9500 50%);
  color: white;
}
.dots {
  display: flex;
  gap: 0.7cqw;
}
.dots i {
  width: 2cqw;
  height: 2cqw;
  border-radius: 50%;
  border: 0.28cqw solid currentColor;
  opacity: 0.45;
}
.dots i:nth-last-child(1) {
  color: #36bf63;
}
.dots i:nth-last-child(2) {
  color: #f9ac00;
}
.dots i:nth-last-child(3) {
  color: #ed4355;
}
.dots i:nth-last-child(4) {
  color: #a447cf;
  opacity: 1;
  background: currentColor;
}
.extra {
  color: #c999e9;
}
@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(6cqw);
  }
}
@keyframes pop {
  from {
    opacity: 0;
    scale: 0.7;
  }
}
</style>
