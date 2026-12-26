<script setup lang="ts">
interface StarParticle {
  id: number
  left: string
  top: string
  size: number
  delay: string
  duration: string
  alpha: number
  color: string
  diamond: boolean
}

const particles: StarParticle[] = [
  { id: 1, left: '7%', top: '6%', size: 8, delay: '0s', duration: '11s', alpha: 0.34, color: '#9dc2fc', diamond: true },
  { id: 2, left: '16%', top: '22%', size: 5, delay: '-3.2s', duration: '13s', alpha: 0.28, color: '#d5b2fa', diamond: false },
  { id: 3, left: '26%', top: '10%', size: 7, delay: '-6.5s', duration: '10.5s', alpha: 0.32, color: '#dfb96e', diamond: true },
  { id: 4, left: '38%', top: '18%', size: 4, delay: '-1.8s', duration: '12.5s', alpha: 0.25, color: '#9dc2fc', diamond: false },
  { id: 5, left: '52%', top: '7%', size: 8, delay: '-4.9s', duration: '11.5s', alpha: 0.34, color: '#e3eeff', diamond: true },
  { id: 6, left: '66%', top: '15%', size: 5, delay: '-7.4s', duration: '14s', alpha: 0.28, color: '#be8af1', diamond: false },
  { id: 7, left: '78%', top: '8%', size: 9, delay: '-2.1s', duration: '10.8s', alpha: 0.36, color: '#9dc2fc', diamond: true },
  { id: 8, left: '90%', top: '20%', size: 6, delay: '-5.8s', duration: '12.2s', alpha: 0.3, color: '#dfb96e', diamond: true },
  { id: 9, left: '12%', top: '48%', size: 6, delay: '-8.2s', duration: '13.5s', alpha: 0.26, color: '#9dc2fc', diamond: true },
  { id: 10, left: '30%', top: '56%', size: 5, delay: '-4.1s', duration: '11.8s', alpha: 0.24, color: '#d5b2fa', diamond: false },
  { id: 11, left: '60%', top: '46%', size: 7, delay: '-9.0s', duration: '12.8s', alpha: 0.28, color: '#9dc2fc', diamond: true },
  { id: 12, left: '84%', top: '52%', size: 5, delay: '-1.2s', duration: '11.2s', alpha: 0.28, color: '#e3eeff', diamond: false },
  { id: 13, left: '22%', top: '78%', size: 7, delay: '-6.0s', duration: '13.2s', alpha: 0.26, color: '#dfb96e', diamond: true },
  { id: 14, left: '74%', top: '74%', size: 6, delay: '-3.7s', duration: '12s', alpha: 0.28, color: '#be8af1', diamond: true }
]
</script>

<template>
  <div
    class="pointer-events-none select-none absolute inset-0 overflow-hidden opacity-55 dark:opacity-100"
    aria-hidden="true"
  >
    <span
      v-for="star in particles"
      :key="star.id"
      class="animate-starfall absolute block"
      :style="{
        left: star.left,
        top: star.top,
        width: `${star.size}px`,
        height: `${star.size}px`,
        backgroundColor: star.color,
        animationDelay: star.delay,
        '--star-dur': star.duration,
        '--star-alpha': String(star.alpha),
        clipPath: star.diamond
          ? 'polygon(50% 0%, 66% 34%, 100% 50%, 66% 66%, 50% 100%, 34% 66%, 0% 50%, 34% 34%)'
          : undefined,
        borderRadius: star.diamond ? undefined : '9999px'
      }"
    />
  </div>
</template>
