<script setup lang="ts">
import type { Song } from "../clientSamples"

const props = defineProps<{ songs: Song[]; picks: number[]; spinning: boolean }>()
const emit = defineEmits<{ finish: [] }>()
// A distinct strip per reel, with the preselected jacket always in the last slot.
const fillers = 20
const reels = props.picks.map((pick) => [
  ...Array.from({ length: fillers }, () => Math.floor(Math.random() * props.songs.length)),
  pick,
])
</script>

<template>
  <div class="slots" aria-hidden="true">
    <div v-for="(reel, i) in reels" :key="i" class="window" :style="{ '--delay': i * 80 + 'ms' }">
      <div
        class="strip"
        :class="{ rolling: spinning }"
        :style="{ '--duration': 2 + i * 0.4 + 's', '--travel': fillers * 100 + '%' }"
        @animationend.self="i === reels.length - 1 && emit('finish')"
      >
        <!-- Anchor the winning frame at zero so fractional row heights never accumulate. -->
        <div
          v-for="(index, j) in reel"
          :key="j"
          class="frame"
          :style="{ top: (j - fillers) * 100 + '%' }"
        >
          <div class="art" :style="{ background: songs[index].cover }" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.slots {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  align-items: start;
  gap: 2cqw;
  padding: 3cqw;
  border-radius: 5cqw;
  background: var(--surface, white);
}
.window {
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 15%;
  background: #53340009;
  animation: enter 0.38s var(--delay) both;
}
.strip {
  position: absolute;
  inset: 0;
}
.rolling {
  animation: scroll-reel var(--duration) cubic-bezier(0.4, 0, 0.2, 1) both;
}
.frame {
  position: absolute;
  inset-inline: 0;
  height: 100%;
}
.art {
  position: absolute;
  inset: 8%;
  border-radius: 13%;
  box-shadow: 0 0 1.2cqw #20170620;
}
.frame:last-child .art {
  animation: reveal 0.4s cubic-bezier(0.2, 0.9, 0.35, 1.35) both;
}
.rolling .frame:last-child .art {
  animation-delay: calc(var(--duration) - 0.25s);
}
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(3cqw) scale(0.88);
  }
}
@keyframes scroll-reel {
  from {
    transform: translateY(var(--travel));
  }
  to {
    transform: none;
  }
}
@keyframes reveal {
  from {
    opacity: 0.55;
    scale: 0.76;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}
</style>
