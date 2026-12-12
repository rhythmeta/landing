<template>
  <svg class="waves" viewBox="0 0 1440 850" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="wave">
        <stop stop-color="#7cceff" />
        <stop offset=".29" stop-color="#7bbfff" />
        <stop offset=".57" stop-color="#2475ff" />
        <stop offset=".82" stop-color="#69caff" />
        <stop offset="1" stop-color="#7984ff" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#wave)">
      <path
        v-for="n in 36"
        :key="n"
        :d="`M-20 ${625 + n * 4.1} C340 ${895 - n * 5.2} 540 ${810 + n * 3.6} 875 ${465 + n * 5.8} S1300 ${640 - n * 9} 1470 ${190 + n * 8.5}`"
        :opacity="0.1 + n * 0.006"
        stroke-width=".95"
      />
      <path d="M-20 735 C360 940 578 683 870 585 S1240 565 1460 210" opacity=".32" />
    </g>
  </svg>
</template>
