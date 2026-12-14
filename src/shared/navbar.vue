<script setup>
import { useRoute, useRouter } from 'vue-router'

defineProps({
  theme: {
    type: String,
    default: 'light',
    validator: (val) => ['light', 'dark'].includes(val),
  },
  showBrand: {
    type: Boolean,
    default: true,
  },
  highlightActive: {
    type: Boolean,
    default: false,
  },
})

const route = useRoute()
const router = useRouter()

const navItems = [
  { label: 'HOME', path: '/' },
  { label: 'WORKS', path: '/works' },
  { label: 'ABOUT', path: '/about' },
  { label: 'CONTACT', path: '/contact' },
]

// Ganti URL ini dengan path foto profil asli Anda, misalnya: '/images/profile.jpg'
const avatarSvg = '/assets/images/kipli porto.jpg'

const navigateTo = (item) => {
  const hasRoute = router.getRoutes().some((r) => r.path === item.path)
  if (hasRoute) {
    router.push(item.path)
  }
}
</script>

<template>
  <header
    class="navbar"
    :class="[`theme-${theme}`, { 'no-brand': !showBrand, 'highlight-active': highlightActive }]"
  >
    <a v-if="showBrand" href="/" class="brand" @click.prevent="navigateTo(navItems[0])">
      <img :src="avatarSvg" alt="Muhammad Rafli" class="brand-avatar" />
      <span class="brand-name">Muhammad Rafli</span>
    </a>

    <nav class="nav-links" aria-label="Main navigation">
      <a
        v-for="item in navItems"
        :key="item.label"
        :href="item.path"
        class="nav-link"
        :class="{ active: route.path === item.path }"
        @click.prevent="navigateTo(item)"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 123px;
  padding: 20px 0 18px;
  border-bottom: 3px solid #1e1e1e;
}

.navbar.no-brand {
  justify-content: flex-end;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  text-decoration: none;
  color: #111111;
}

.brand-avatar {
  width: 82px;
  height: 82px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.brand-name {
  font-size: 40px;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 3.5px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.8vw, 38px);
}

.nav-link {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #1b1b1b;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
  transition: opacity 0.2s ease;
}

.nav-link:hover {
  opacity: 0.65;
}

.nav-link.active {
  font-weight: 700;
  text-decoration-thickness: 1.5px;
}

.navbar.highlight-active .nav-link.active {
  color: #936443;
  text-decoration-color: #936443;
}

/* Dark theme variant (hanya ubah warna, ukuran tetap sama dengan home) */
.navbar.theme-dark {
  border-bottom-color: #ffffff;
}

.navbar.theme-dark .brand {
  color: #ffffff;
}

.navbar.theme-dark .nav-link {
  color: #f5f5f5;
}

.navbar.theme-dark .nav-link.active {
  color: #936443;
  text-decoration-color: #936443;
}

@media (max-width: 720px) {
  .navbar {
    min-height: auto;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 20px 0 14px;
    border-bottom-width: 1.5px;
  }

  .navbar.no-brand {
    align-items: center;
    justify-content: center;
    padding: 36px 16px 14px;
  }

  .nav-links {
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px clamp(14px, 5vw, 28px);
  }

  .nav-link {
    font-size: clamp(0.8rem, 3.6vw, 0.95rem);
    text-decoration-thickness: 1.5px;
  }

  .brand-avatar {
    width: 44px;
    height: 44px;
  }
}
</style>
