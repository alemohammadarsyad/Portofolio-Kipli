<script setup>
import { useHomeController } from '../controller/controller_home.vue'
import DesktopHome from '../widget/desktop_home.vue'
import MobileHome from '../widget/mobile_home.vue'

const { isMobile } = useHomeController()
</script>

<template>
  <MobileHome v-if="isMobile" />
  <DesktopHome v-else />
</template>
