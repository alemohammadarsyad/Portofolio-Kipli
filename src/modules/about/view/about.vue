<script setup>
import { useAboutController } from '../controller/controller_about.vue'
import DesktopAbout from '../widget/desktop_about.vue'
import MobileAbout from '../widget/mobile_about.vue'

const { isMobile } = useAboutController()
</script>

<template>
  <MobileAbout v-if="isMobile" />
  <DesktopAbout v-else />
</template>
