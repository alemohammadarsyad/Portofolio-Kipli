<script setup>
import Navbar from '@/shared/navbar.vue'
import { useHomeController } from '../controller/controller_home.vue'

const { heroContent, handleExplore } = useHomeController()
</script>

<template>
  <div class="mobile-home">
    <!-- Memakai navbar.vue yang sudah ada tanpa brand di kiri -->
    <Navbar :show-brand="false" />

    <div class="mobile-container">
      <main class="mobile-hero">
        <div class="eyebrow-group">
          <p class="eyebrow-text">{{ heroContent.eyebrow }}</p>
          <p class="author-name">Muhammad Rafli</p>
        </div>

        <h1 class="hero-title">
          <span class="title-sans">{{ heroContent.titleSans }}</span>
          <span class="title-serif">{{ heroContent.titleSerif }}</span>
        </h1>

        <p class="hero-subtitle">{{ heroContent.subtitle }}</p>
      </main>

      <footer class="mobile-cta">
        <span class="cta-label">EXPLORE MY WORKS</span>
        <span class="cta-line" aria-hidden="true"></span>
        <button
          type="button"
          class="cta-circle"
          aria-label="Explore my works"
          @click="handleExplore"
        >
          <svg
            width="20"
            height="20"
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
      </footer>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400;1,500&family=Montserrat:wght@400;500;700;800;900&display=swap');

.mobile-home {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background-color: #f3efe6;
  color: #141414;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
}

.mobile-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: clamp(32px, 5vh, 48px) 28px 34px;
}

.mobile-hero {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.eyebrow-group {
  margin-bottom: clamp(42px, 7vh, 64px);
}

.eyebrow-text {
  margin: 0;
  font-size: clamp(1rem, 4.4vw, 1.2rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #222222;
}

.author-name {
  margin: 4px 0 0;
  font-size: clamp(0.8rem, 3.4vw, 0.92rem);
  font-weight: 400;
  color: #2b2b2b;
}

.hero-title {
  margin: 0;
  display: flex;
  flex-direction: column;
  line-height: 0.95;
}

.title-sans {
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-size: clamp(2.5rem, 11.5vw, 3.4rem);
  letter-spacing: 0.01em;
  text-transform: uppercase;
  color: #080808;
}

.title-serif {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: clamp(3rem, 13.5vw, 4rem);
  line-height: 0.96;
  color: #080808;
  margin-top: 2px;
}

.hero-subtitle {
  margin: 18px 0 0;
  font-size: clamp(0.9rem, 3.9vw, 1.05rem);
  font-weight: 400;
  letter-spacing: 0.02em;
  color: #222222;
}

/* Bottom CTA bar */
.mobile-cta {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-top: 32px;
}

.cta-label {
  font-size: clamp(0.82rem, 3.5vw, 0.95rem);
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #111111;
  white-space: nowrap;
}

.cta-line {
  flex: 1;
  height: 1.5px;
  background-color: #2b2b2b;
}

.cta-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid #444444;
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
  transform: translateX(2px);
}
</style>
