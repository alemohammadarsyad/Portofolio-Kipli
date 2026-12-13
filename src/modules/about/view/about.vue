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

          <!-- Ilustrasi karakter line-art di kanan bawah -->
          <div class="illustration-wrap" aria-hidden="true">
            <img :src="illustrationUrl" alt="" class="illustration-img" />
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Montserrat:wght@400;500;600;700&display=swap');

.about-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  color: #141414;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow-x: hidden;
}

.container {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 10px 50px 0;
}

.about-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: 28px;
}

.page-title {
  margin: 0 0 clamp(36px, 6.5vh, 76px);
  font-size: clamp(1.15rem, 1.6vw, 1.6rem);
  font-weight: 400;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #141414;
}

.about-grid {
  flex: 1;
  display: grid;
  grid-template-columns: max-content auto minmax(0, 1fr) auto;
  align-items: start;
  gap: clamp(18px, 2.2vw, 38px);
}

.headline-col {
  display: flex;
  align-items: center;
  padding-top: 6px;
}

.about-headline {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2.5rem, 5.4vw, 6.2rem);
  font-weight: 400;
  line-height: 1.07;
  letter-spacing: -0.01em;
  color: #0b0b0b;
  white-space: nowrap;
}

.about-headline .accent {
  color: #936443;
}

.divider {
  width: 2px;
  height: clamp(210px, 21vw, 310px);
  margin-top: 4px;
  background-color: #1e1e1e;
}

.bio-col {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: clamp(18px, 2vw, 30px);
  padding-top: 10px;
}

.bio-paragraph {
  margin: 0;
  font-size: clamp(0.95rem, 1.38vw, 1.55rem);
  font-weight: 400;
  line-height: 1.52;
  color: #1a1a1a;
  white-space: nowrap;
}

.illustration-wrap {
  align-self: end;
  justify-self: end;
  width: 400px;
  margin-top: clamp(48px, 10vh, 140px);
  margin-right: clamp(-95px, -4.5vw, -50px);
  pointer-events: none;
}

.illustration-img {
  display: block;
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
}

@media (max-width: 1180px) {
  .about-grid {
    grid-template-columns: max-content auto minmax(0, 1fr);
    gap: clamp(18px, 2.8vw, 36px);
  }

  .about-headline {
    font-size: clamp(2.4rem, 5.2vw, 4.2rem);
  }

  .bio-paragraph {
    font-size: clamp(0.95rem, 1.5vw, 1.25rem);
    white-space: normal;
  }

  .desktop-br {
    display: none;
  }

  .illustration-wrap {
    grid-column: 1 / -1;
    justify-self: end;
    width: clamp(240px, 34vw, 360px);
    margin-top: 16px;
    margin-right: -40px;
  }
}

@media (max-width: 820px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .headline-col,
  .bio-col {
    padding-top: 0;
  }

  .about-headline {
    white-space: normal;
    font-size: clamp(2.4rem, 9vw, 3.6rem);
  }

  .divider {
    width: 120px;
    height: 2px;
    min-height: 0;
    margin-top: 0;
  }

  .bio-col {
    max-width: 560px;
  }

  .illustration-wrap {
    width: clamp(200px, 55vw, 300px);
    margin-top: 8px;
    margin-right: -24px;
  }
}

@media (max-width: 720px) {
  .container {
    padding: 10px 24px 0;
  }
}
</style>
