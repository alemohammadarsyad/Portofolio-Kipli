<script setup>
import { useWorksController } from '../controller/controller_works.vue'
import DesktopWorks from '../widget/desktop_works.vue'
import MobileWorks from '../widget/mobile_works.vue'

const { isMobile } = useWorksController()
</script>

<template>
  <MobileWorks v-if="isMobile" />
  <DesktopWorks v-else />
</template>
