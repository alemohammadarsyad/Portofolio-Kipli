<script setup>
import Navbar from '@/shared/navbar.vue'
import { useHomeController } from '../controller/controller_home.vue'
const { heroContent, handleExplore } = useHomeController()
</script>

<template>
  <div class="portfolio-page">
    <div class="container">
      <Navbar />

      <!-- Hero Section -->
      <main class="hero">
        <div class="eyebrow">
          <span class="eyebrow-text">{{ heroContent.eyebrow }}</span>
          <span class="eyebrow-line" aria-hidden="true"></span>
        </div>

        <h1 class="hero-title">
          <span class="title-sans">{{ heroContent.titleSans }}</span>
          <span class="title-serif">{{ heroContent.titleSerif }}</span>
        </h1>

        <div class="hero-subtitle-row">
          <p class="hero-subtitle">{{ heroContent.subtitle }}</p>
          <button
            type="button"
            class="cta-circle"
            aria-label="Explore works"
            @click="handleExplore"
          >
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400;1,500&family=Montserrat:wght@400;500;700;800;900&display=swap');

.portfolio-page {
  min-height: 100vh;
  background-color: #f3efe6;
  color: #141414;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
}

.container {
  padding: 10px 50px;
}

/* Hero */
.hero {
  padding: clamp(72px, 12vh, 130px) 0 80px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 26px;
}

.eyebrow-text {
  font-size: 40px;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #2b2b2b;
}

.eyebrow-line {
  display: inline-block;
  width: 180px;
  height: 3px;
  background-color: #2b2b2b;
}

.hero-title {
  margin: 0;
  display: flex;
  flex-direction: column;
  line-height: 0.96;
}

.title-sans {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 140px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: #080808;
}

.title-serif {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: 190px;
  line-height: 0.98;
  color: #080808;
  margin-top: 2px;
}

.hero-subtitle-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: clamp(28px, 4.5vh, 44px);
}

.hero-subtitle {
  margin: 0;
  font-size: 35px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #222222;
}

.cta-circle {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 3.4px solid #3c3c3c;
  background: transparent;
  color: #222222;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.cta-circle:hover {
  background-color: #141414;
  border-color: #141414;
  color: #f3efe6;
  transform: translateX(3px);
}
</style>
