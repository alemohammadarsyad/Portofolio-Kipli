<script>
import { ref, onMounted, onUnmounted } from 'vue'

export function useWorksController() {
  const isMobile = ref(false)

  const works = [
    {
      number: '01',
      titleLines: ['Graduation', '&', 'Celebration'],
      description: 'Wisuda, ulang tahun, perayaan, pesta, dan momen spesial.',
      image: '/assets/images/kipli porto (1).jpg',
    },
    {
      number: '02',
      titleLines: ['Music', '&', 'Performance'],
      description: 'Konser, event musik, pertunjukan, dan penampilan panggung.',
      image: '/assets/images/kipli porto (2).jpg',
    },
    {
      number: '03',
      titleLines: ['Sports', '&', 'Action'],
      description: 'Sepak bola, pertandingan, kompetisi, dan aktivitas olahraga.',
      image: '/assets/images/kipli porto (3).jpg',
    },
    {
      number: '04',
      titleLines: ['Festival', '&', 'Community'],
      description: 'Festival, kegiatan masyarakat, dan acara komunitas.',
      image: '/assets/images/kipli porto (4).jpg',
    },
    {
      number: '05',
      titleLines: ['Portrait', '&', 'People'],
      description: 'Portrait individu, candid, human interest, dan foto personal.',
      image: '/assets/images/kipli porto (5).jpg',
    },
    {
      number: '06',
      titleLines: ['Event', '&', 'Documentation'],
      description:
        'Seminar, acara formal, gathering, dokumentasi organisasi, dan berbagai kegiatan lainnya.',
      image: '/assets/images/kipli porto (6).jpg',
    },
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
    works,
  }
}
</script>

<script setup>
const { isMobile, works } = useWorksController()
</script>

<template>
  <slot :is-mobile="isMobile" :works="works" />
</template>
