<script setup lang="ts">
import SiteHeader from "./components/SiteHeader.vue"
import { ArrowUp } from "@lucide/vue"
</script>
<template>
  <SiteHeader />
  <RouterView :key="$route.path" />
  <footer class="shell">
    <RouterLink class="brand" to="/"><img src="/rhythmeta-icon.svg" alt="" />Rhythmeta</RouterLink>
    <a href="https://github.com/rhythmeta">GitHub</a>
    <a href="https://dash.rhythmeta.org">Dashboard</a>
    <a href="#top" aria-label="返回顶部"><ArrowUp /></a>
  </footer>
</template>
