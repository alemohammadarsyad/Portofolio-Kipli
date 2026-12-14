<script setup>
import Navbar from '@/shared/navbar.vue'
import { useContactController } from '../controller/controller_contact.vue'

const { illustrationUrl, contacts } = useContactController()
</script>

<template>
  <div class="mobile-contact">
    <Navbar :show-brand="false" />

    <main class="mobile-container">
      <section class="top-section" aria-label="Informasi Kontak">
        <p class="interested-title">INTERESTED?</p>
        <h1 class="page-title">CONTACT ME</h1>

        <ul class="contact-list">
          <li v-for="item in contacts" :key="item.id">
            <a
              :href="item.href"
              class="contact-item"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
            >
              <span class="icon-circle" aria-hidden="true">
                <img :src="item.svg" alt="" class="contact-icon" />
              </span>

              <span class="contact-text">
                <span class="contact-label">{{ item.label }}</span>
                <span class="contact-value">{{ item.value }}</span>
              </span>
            </a>
          </li>
        </ul>
      </section>

      <section class="bottom-section">
        <h2 class="closing-headline">
          <span class="headline-dark">
            Let's<br />
            create<br />
            something
          </span>
          <span class="headline-accent">meaningful.</span>
        </h2>

        <div class="illustration-wrap" aria-hidden="true">
          <img :src="illustrationUrl" alt="" class="illustration-img" />
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400;1,500&family=Montserrat:wght@400;500;700;800&display=swap');

.mobile-contact {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background-color: #f3efe6;
  color: #141414;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow-x: hidden;
}

.mobile-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 4vh, 34px) 0 0;
}

.top-section {
  position: relative;
  z-index: 1;
  padding: 0 24px;
  margin-top: 20px;
}

.interested-title {
  margin: 0 0 12px;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(2.15rem, 10vw, 3rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: #3f3d3b;
  margin-bottom: 30px;
}

.page-title {
  margin: 0 0 22px;
  font-size: clamp(1rem, 4.2vw, 1.2rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #222222;
}

.contact-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 30px;
}

.contact-item {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  text-decoration: none;
  color: #141414;
  transition: opacity 0.2s ease;
}

.contact-item:hover {
  opacity: 0.72;
}

.icon-circle {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1.4px solid #222222;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-icon {
  width: 30px;
  height: 30px;
  display: block;
  object-fit: contain;
}

.contact-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.contact-label {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #1b1b1b;
}

.contact-value {
  font-size: 16px;
  font-weight: 400;
  color: #2b2b2b;
  letter-spacing: 0.01em;
}

/* Bagian Bawah: Headline kiri + Ilustrasi miring dari kanan bawah */
.bottom-section {
  flex: 1;
  margin-top: -48px;
  padding: 48px 0 0 24px;
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  align-items: end;
  overflow: hidden;
}

.closing-headline {
  position: relative;
  z-index: 1;
  margin: 0;
  padding: 28px 0 32px;
  display: flex;
  flex-direction: column;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: clamp(2.1rem, 9.6vw, 2.85rem);
  line-height: 1.05;
}

.headline-dark {
  color: #141414;
}

.headline-accent {
  color: #b47c5b;
}

.illustration-wrap {
  justify-self: end;
  align-self: end;
  width: clamp(520px, 62vw, 700px);
  margin-top: -24px;
  margin-right: -150px;
  margin-bottom: -12px;
  pointer-events: none;
}

.illustration-img {
  display: block;
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
  transform: rotate(-20deg);
  transform-origin: 45% 65%;
}
</style>
