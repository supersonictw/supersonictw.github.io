<script setup lang="ts">
const uid = useId()
const gradientId = computed(() => `tsukuyomi-moon-${uid}`)
</script>

<template>
  <svg
    class="w-44 h-40 animate-moon-float drop-shadow-[0_14px_28px_rgba(30,36,64,0.22)]"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 180 180"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gradientId" x1="48" y1="36" x2="132" y2="144" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#9DC2FC" />
        <stop offset="52%" stop-color="#7DA5F8" />
        <stop offset="100%" stop-color="#BE8AF1" />
      </linearGradient>
    </defs>
    <circle
      cx="90"
      cy="90"
      r="70"
      :stroke="`url(#${gradientId})`"
      stroke-width="1"
      stroke-dasharray="4 6"
      opacity="0.65"
    />
    <g class="animate-moon-orbit-fast">
      <ellipse
        cx="90"
        cy="90"
        rx="64"
        ry="26"
        transform="rotate(-28 90 90)"
        stroke="#9DC2FC"
        stroke-width="1.2"
        opacity="0.62"
      />
    </g>
    <g class="animate-moon-orbit-reverse">
      <ellipse
        cx="90"
        cy="90"
        rx="58"
        ry="24"
        transform="rotate(34 90 90)"
        stroke="#BE8AF1"
        stroke-width="1.1"
        opacity="0.54"
      />
    </g>
    <path
      d="M108 42A48 48 0 1 0 134 118A38 38 0 1 1 108 42Z"
      :fill="`url(#${gradientId})`"
    />
    <circle cx="66" cy="56" r="10" stroke="#9DC2FC" stroke-width="1.6" opacity="0.85" />
    <circle cx="118" cy="58" r="10" stroke="#BE8AF1" stroke-width="1.6" opacity="0.85" />
    <polygon class="animate-pin-twinkle" points="54,74 58,82 54,90 50,82" fill="#DFB96E" />
    <polygon
      class="animate-pin-twinkle"
      style="animation-delay: 0.55s"
      points="126,102 129.5,109 126,116 122.5,109"
      fill="#DFB96E"
    />
    <polygon
      class="animate-pin-twinkle"
      style="animation-delay: 1.05s"
      points="124,78 126.5,83 124,88 121.5,83"
      fill="#D94C63"
      opacity="0.9"
    />
    <polygon
      class="animate-pin-twinkle"
      style="animation-delay: 0.7s"
      points="92,134 94.5,139 92,144 89.5,139"
      fill="#5CE1E6"
      opacity="0.8"
    />
  </svg>
</template>
