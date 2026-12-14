<script>
import { ref, onMounted, onUnmounted } from 'vue'

export function useAboutController() {
  const isMobile = ref(false)

  // Jika ingin mengganti ilustrasi dengan file gambar lain, ubah path ini
  const illustrationUrl = '/assets/images/kipli porto (7).jpg'

  const bioParagraphs = [
    'My journey in photography began at the age of 13, and now, at 22, I continue to explore, learn, and tell stories through my lens.',
    'With a flexible approach and an artistic eye, I aim to capture not just what happens but the feeling behind it.',
  ]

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

  return {
    isMobile,
    illustrationUrl,
    bioParagraphs,
  }
}
</script>

<script setup>
const { isMobile, illustrationUrl, bioParagraphs } = useAboutController()
</script>

<template>
  <slot
    :is-mobile="isMobile"
    :illustration-url="illustrationUrl"
    :bio-paragraphs="bioParagraphs"
  />
</template>
