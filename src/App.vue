<script setup>
import { watch, onMounted, onUnmounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'

const route = useRoute()
let mediaQuery = null

const applyPageBackground = () => {
  const isMobile = mediaQuery ? mediaQuery.matches : window.innerWidth <= 720

  let bgColor = '#f3efe6'
  if (route.path === '/works') {
    bgColor = '#000000'
  } else if (route.path === '/about') {
    bgColor = isMobile ? '#f3efe6' : '#ffffff'
  }

  document.documentElement.style.backgroundColor = bgColor
  document.body.style.backgroundColor = bgColor

  const themeMeta = document.querySelector('meta[name="theme-color"]')
  if (themeMeta) {
    themeMeta.setAttribute('content', bgColor)
  }
}

watch(() => route.path, applyPageBackground, { immediate: true })

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 720px)')
  applyPageBackground()
  mediaQuery.addEventListener('change', applyPageBackground)
})

onUnmounted(() => {
  if (mediaQuery) {
    mediaQuery.removeEventListener('change', applyPageBackground)
  }
})
</script>

<template>
  <RouterView />
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background-color: #f3efe6;
}
</style>
