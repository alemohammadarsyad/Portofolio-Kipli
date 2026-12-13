<script setup>
import Navbar from '@/shared/navbar.vue'

// Jika ingin mengganti ilustrasi SVG dengan file gambar (PNG/SVG), isi path-nya di sini, misal: '/assets/images/about-illustration.png'
const illustrationUrl = '/assets/images/kipli porto (7).jpg'
</script>

<template>
  <div class="about-page">
    <div class="container">
      <Navbar :show-brand="false" :highlight-active="true" />

      <main class="about-content">
        <h1 class="page-title">ABOUT ME</h1>

        <section class="about-grid" aria-label="Tentang Muhammad Rafli">
          <div class="headline-col">
            <h2 class="about-headline">
              A visual storyteller<br />
              who finds <span class="accent">beauty</span><br />
              in every moment.
            </h2>
          </div>

          <div class="divider" aria-hidden="true"></div>

          <div class="bio-col">
            <p class="bio-paragraph">
              My journey in photography began at<br class="desktop-br" />
              the age of 13, and now, at 22, I continue<br class="desktop-br" />
              to explore, learn,<br class="desktop-br" />
              and tell stories through my lens.
            </p>
            <p class="bio-paragraph">
              With a flexible approach and an artistic<br class="desktop-br" />
              eye, I aim to capture not just what<br class="desktop-br" />
              happens but the feeling behind it.
            </p>
          </div>
        </section>
      </main>
    </div>

    <!-- Ilustrasi karakter line-art di kanan bawah -->
    <div class="illustration-wrap" aria-hidden="true">
      <img :src="illustrationUrl" alt="" class="illustration-img" />
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Montserrat:wght@400;500;600;700&display=swap');

.about-page {
  position: relative;
  min-height: 100vh;
  background-color: #ffffff;
  color: #141414;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow-x: hidden;
}

.container {
  padding: 10px 50px 80px;
}

.about-content {
  position: relative;
  z-index: 1;
  padding-top: 32px;
}

.page-title {
  margin: 0 0 clamp(44px, 8vh, 88px);
  font-size: clamp(1.25rem, 1.8vw, 7.55rem);
  font-weight: 400;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #141414;
}

.about-grid {
  display: grid;
  grid-template-columns: max-content auto minmax(0, 1fr);
  align-items: stretch;
  gap: clamp(24px, 3.5vw, 64px);
  max-width: 1420px;
}

.headline-col {
  display: flex;
  align-items: center;
}

.about-headline {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2.8rem, 5.4vw, 6rem);
  font-weight: 400;
  line-height: 1.06;
  letter-spacing: -0.01em;
  color: #0b0b0b;
  white-space: nowrap;
}

.about-headline .accent {
  color: #936443;
}

.divider {
  width: 2px;
  min-height: 280px;
  background-color: #1e1e1e;
}

.bio-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
  padding-right: clamp(0px, 8vw, 140px);
}

.bio-paragraph {
  margin: 0;
  font-size: 25px;
  font-weight: 400;
  line-height: 1.52;
  color: #1a1a1a;
}

.illustration-wrap {
  position: absolute;
  right: -60px;
  bottom: 0;
  width: 450px;
  pointer-events: none;
}

.illustration-svg,
.illustration-img {
  display: block;
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
}

@media (max-width: 1024px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .about-headline {
    white-space: normal;
  }

  .divider {
    width: 120px;
    height: 2px;
    min-height: 0;
  }

  .bio-col {
    padding-right: 0;
    max-width: 560px;
  }

  .desktop-br {
    display: none;
  }

  .illustration-wrap {
    position: static;
    margin: 24px 0 0 auto;
    padding-right: 24px;
  }
}

@media (max-width: 720px) {
  .container {
    padding: 10px 24px 48px;
  }
}
</style>
