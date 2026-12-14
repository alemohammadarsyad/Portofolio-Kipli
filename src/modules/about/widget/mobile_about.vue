<script setup>
import Navbar from '@/shared/navbar.vue'
import { useAboutController } from '../controller/controller_about.vue'

const { illustrationUrl, bioParagraphs } = useAboutController()
</script>

<template>
  <div class="mobile-about">
    <Navbar :show-brand="false" :highlight-active="true" />

    <main class="mobile-container">
      <h1 class="page-title">ABOUT ME</h1>

      <section class="mobile-body" aria-label="Tentang Muhammad Rafli">
        <div class="text-col">
          <h2 class="about-headline">
            A visual<br />
            storyteller<br />
            who finds<br />
            <span class="accent">beauty</span><br />
            in every<br />
            moment.
          </h2>

          <div class="bio-col">
            <p v-for="(paragraph, idx) in bioParagraphs" :key="idx" class="bio-paragraph">
              {{ paragraph }}
            </p>
          </div>
        </div>

        <div class="illustration-wrap" aria-hidden="true">
          <img :src="illustrationUrl" alt="" class="illustration-img" />
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Montserrat:wght@400;500;600;700&display=swap');

.mobile-about {
  min-height: 100dvh;
  background-color: #f3efe6;
  color: #141414;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow-x: hidden;
}

.mobile-container {
  padding: clamp(24px, 4vh, 36px) 24px 40px;
}

.page-title {
  margin: 0 0 clamp(24px, 4.5vh, 40px);
  font-size: clamp(1.05rem, 4.4vw, 1.25rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #141414;
  margin-bottom: 50px;
}

.mobile-body {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
  align-items: start;
  gap: 4px;
}

.text-col {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: clamp(22px, 4vh, 36px);
}

.about-headline {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 55px;
  font-weight: 400;
  line-height: 0.96;
  letter-spacing: -0.01em;
  color: #0b0b0b;
}

.about-headline .accent {
  color: #c8835b;
}

.bio-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bio-paragraph {
  margin: 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.48;
  color: #1f1f1f;
}

.illustration-wrap {
  align-self: center;
  justify-self: end;
  width: clamp(340px, 55vw, 600px);
  margin-top: clamp(10px, 10vh, 20px);
  margin-right: -112px;
  pointer-events: none;
}

.illustration-img {
  display: block;
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
  -webkit-mask-image: linear-gradient(to bottom, #000000 72%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000000 72%, transparent 100%);
}
</style>
