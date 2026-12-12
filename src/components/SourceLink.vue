<script setup lang="ts">
import { ArrowUpRight } from "@lucide/vue"
defineProps<{ app?: string }>()
</script>
<template>
  <a
    class="btn secondary"
    target="_blank"
    rel="noreferrer"
    :href="'https://github.com/rhythmeta/' + (app || '')"
  >
    <svg viewBox="0 0 24 24" width="21" fill="currentColor" aria-hidden="true">
      <path
        d="M12 .4A12 12 0 0 0 8.2 23.8c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.9 2.7 1.4 3.5 1 .1-.7.4-1.2.8-1.5-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.3c0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .4Z"
      />
    </svg>
    GitHub <ArrowUpRight :size="17" />
  </a>
</template>
