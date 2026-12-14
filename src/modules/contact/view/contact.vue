<script setup>
import { useContactController } from '../controller/controller_contact.vue'
import DesktopContact from '../widget/desktop_contact.vue'
import MobileContact from '../widget/mobile_contact.vue'

const { isMobile } = useContactController()
</script>

<template>
  <MobileContact v-if="isMobile" />
  <DesktopContact v-else />
</template>
