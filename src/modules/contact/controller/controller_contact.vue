<script>
import { ref, onMounted, onUnmounted } from 'vue'

export function useContactController() {
  const isMobile = ref(false)

  // Jika ingin mengganti ilustrasi dengan file gambar lain, ubah path ini
  const illustrationUrl = '/assets/images/kipli porto (8).jpg'

  const contacts = [
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      value: '_rafliimhmmd',
      href: 'https://instagram.com/_rafliimhmmd',
      external: true,
      svg: '/assets/icons/instagram.svg',
    },
    {
      id: 'email',
      label: 'EMAIL',
      value: 'dipanggilnyakipli@gmail.com',
      href: 'mailto:dipanggilnyakipli@gmail.com',
      external: false,
      svg: '/assets/icons/email.svg',
    },
    {
      id: 'whatsapp',
      label: 'WHATSAPP',
      value: '0895341707447',
      href: 'https://wa.me/62895341707447',
      external: true,
      svg: '/assets/icons/whatsapp.svg',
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
    illustrationUrl,
    contacts,
  }
}
</script>

<script setup>
const { isMobile, illustrationUrl, contacts } = useContactController()
</script>

<template>
  <slot :is-mobile="isMobile" :illustration-url="illustrationUrl" :contacts="contacts" />
</template>
