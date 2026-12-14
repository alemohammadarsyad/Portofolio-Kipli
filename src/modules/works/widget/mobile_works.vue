<script setup>
import Navbar from '@/shared/navbar.vue'
import { useWorksController } from '../controller/controller_works.vue'

const { works } = useWorksController()
</script>

<template>
  <div class="mobile-works">
    <Navbar theme="dark" :show-brand="false" />

    <main class="mobile-container">
      <h1 class="page-title">WORKS</h1>

      <section class="works-list" aria-label="Kategori Karya Fotografi">
        <article v-for="work in works" :key="work.number" class="work-item">
          <div class="work-card">
            <img :src="work.image" :alt="work.titleLines.join(' ')" class="card-image" />
            <div class="card-fade" aria-hidden="true"></div>

            <div class="card-content">
              <span class="card-number">{{ work.number }}</span>
              <h2 class="card-title">
                <span v-for="(line, idx) in work.titleLines" :key="idx" class="title-line">
                  {{ line }}
                </span>
              </h2>
            </div>
          </div>

          <p class="work-description">{{ work.description }}</p>
        </article>
      </section>
    </main>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@400;500;700;800&display=swap');

.mobile-works {
  min-height: 100dvh;
  background-color: #000000;
  color: #ffffff;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
}

.mobile-container {
  padding: 24px 24px 48px;
}

.page-title {
  margin: 0 0 24px;
  font-size: 1.35rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #ffffff;
}

.works-list {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.work-item {
  display: flex;
  flex-direction: column;
}

.work-card {
  position: relative;
  height: 170px;
  background-color: #ffffff;
  border: 3px solid #8a5e3e;
  border-radius: 14px;
  overflow: hidden;
}

.card-image {
  position: absolute;
  top: 0;
  right: 0;
  width: 72%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.06);
}

.card-fade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    #ffffff 0%,
    #ffffff 34%,
    rgba(255, 255, 255, 0.88) 46%,
    rgba(255, 255, 255, 0) 70%
  );
  pointer-events: none;
}

.card-content {
  position: relative;
  z-index: 1;
  height: 100%;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  color: #111111;
}

.card-number {
  font-family: 'Montserrat', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #0d0d0d;
  margin-bottom: 8px;
}

.card-title {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.18;
  color: #141414;
}

.title-line {
  display: block;
}

.work-description {
  margin: 10px 2px 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1.4;
  color: #e8e8e8;
  text-align: justify;
}
</style>
