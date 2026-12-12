<template>
  <div class="status ios-status" aria-hidden="true">
    <svg viewBox="0 0 1320 192" fill="currentColor">
      <text
        x="142"
        y="117"
        font-size="53"
        font-weight="750"
        textLength="156"
        lengthAdjust="spacingAndGlyphs"
      >
        10:48
      </text>
      <g transform="translate(311 74)">
        <path
          d="M13 6q3-1 4-3a7 7 0 0 1 11 0q1 2 4 3c5 3 6 9 6 16 0 4 1 5 4 8q3 3 1 6ZM8 15c-1 2-1 4-1 8 0 3-1 5-4 7-4 4-2 8 3 8h25ZM15 41h15a8 8 0 0 1-15 0Z"
        />
        <path
          d="M3 4.5 42.5 44"
          fill="none"
          stroke="currentColor"
          stroke-width="3.6"
          stroke-linecap="round"
        />
      </g>
      <g class="dynamic-island">
        <rect x="471" y="37" width="378" height="112" rx="56" fill="#000" />
        <circle cx="793" cy="93" r="26" fill="#0b0b10" />
        <circle cx="793" cy="93" r="19" fill="#06071a" />
        <ellipse cx="798" cy="86" rx="8" ry="5" fill="#222843" />
        <circle cx="787" cy="101" r="4" fill="#161c32" />
      </g>
      <g transform="translate(937 74)">
        <rect y="22" width="11" height="21" rx="5" />
        <rect x="18" y="16" width="11" height="27" rx="5" />
        <rect x="36" y="8" width="11" height="35" rx="5" />
        <rect x="54" width="11" height="43" rx="5" opacity=".32" />
      </g>
      <g transform="translate(1052.5 74)">
        <path
          d="M-25.5 14.4Q0 -6 25.5 14.4M-14.8 25Q0 13.7 14.8 25"
          stroke="currentColor"
          stroke-width="8.8"
          fill="none"
          stroke-linecap="round"
        />
        <path d="M-8 36Q-10 34 -7 32Q0 28 7 32Q10 34 8 36L3 42.5Q0 45 -3 42.5Z" />
      </g>
      <g transform="translate(1105 74)">
        <rect width="85" height="45" rx="14" opacity=".38" />
        <path d="M26.35 0H15Q0 0 0 15V30Q0 45 15 45H26.35Z" />
        <path d="M88 15Q100 22.5 88 30Z" opacity=".46" />
        <path
          d="M22 15C26 7 39 10 37 17Q36 21 30 22C45 22 38 40 21 32M49 16L56 11V34"
          stroke="var(--screen-bg)"
          fill="none"
          stroke-width="7.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
    </svg>
  </div>
</template>
<style scoped>
.ios-status svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
