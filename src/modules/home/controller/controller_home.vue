<script>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

export function useHomeController() {
  const router = useRouter()
  const isMobile = ref(false)

  const heroContent = {
    eyebrow: 'PHOTOGRAPHY PORTFOLIO',
    titleSans: 'CAPTURING',
    titleSerif: 'Moments.',
    subtitle: 'Capturing People, Moments & Stories',
  }

  let mediaQuery = null

  const updateViewport = () => {
    if (mediaQuery) {
      isMobile.value = mediaQuery.matches
    }
  }

  onMounted(() => {
    mediaQuery = window.matchMedia('(max-width: 720px)')
    updateViewport()
    mediaQuery.addEventListener('change', updateViewport)
  })

  onUnmounted(() => {
    if (mediaQuery) {
      mediaQuery.removeEventListener('change', updateViewport)
    }
  })

  const handleExplore = () => {
    router.push('/works')
  }

  return {
    isMobile,
    heroContent,
    handleExplore,
  }
}
</script>

<script setup>
const { isMobile, heroContent, handleExplore } = useHomeController()
</script>

<template>
  <slot :is-mobile="isMobile" :hero-content="heroContent" :handle-explore="handleExplore" />
</template>
