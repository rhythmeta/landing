<script setup lang="ts">
import { ArrowUpRight, Menu, X } from "@lucide/vue"
import { ref } from "vue"

const open = ref(false)
</script>
<template>
  <header class="shell" @keydown.esc="open = false" @click="open = false">
    <RouterLink class="brand" to="/"><img src="/rhythmeta-icon.svg" alt="" />Rhythmeta</RouterLink>
    <nav :class="{ open }" id="navigation">
      <RouterLink to="/" :class="{ current: $route.path === '/' && !$route.hash }">首页</RouterLink>
      <RouterLink
        :to="{ path: $route.path, hash: '#features' }"
        :class="{ current: $route.hash === '#features' }"
        >功能</RouterLink
      >
      <RouterLink
        to="/maimaid"
        :class="{ current: $route.path === '/maimaid' && $route.hash !== '#features' }"
        >maimaid</RouterLink
      >
      <RouterLink
        to="/chunithmd"
        :class="{ current: $route.path === '/chunithmd' && $route.hash !== '#features' }"
        >chunithmd</RouterLink
      >
      <RouterLink to="/#about" :class="{ current: $route.hash === '#about' }">关于我们</RouterLink>
    </nav>
    <a class="dashboard" href="https://dash.rhythmeta.org" target="_blank" rel="noreferrer"
      >Dashboard <ArrowUpRight :size="17"
    /></a>
    <button
      class="menu"
      aria-controls="navigation"
      aria-label="导航菜单"
      :aria-expanded="open"
      @click.stop="open = !open"
    >
      <X v-if="open" /><Menu v-else />
    </button>
  </header>
</template>
