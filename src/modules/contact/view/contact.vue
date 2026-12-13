<script setup>
import Navbar from '@/shared/navbar.vue'

// Jika ingin mengganti ilustrasi SVG dengan file gambar, isi path-nya di sini, misal: '/assets/images/kipli porto (8).jpg'
const illustrationUrl = '/assets/images/kipli porto (8).jpg'

const contacts = [
  {
    id: 'instagram',
    label: 'instagram',
    value: '_rafliimhmmd',
    href: 'https://instagram.com/_rafliimhmmd',
    external: true,
    svg: '/assets/icons/instagram.svg'
  },
  {
    id: 'email',
    label: 'email',
    value: 'dipanggilnyakipli@gmail.com',
    href: 'mailto:dipanggilnyakipli@gmail.com',
    external: false,
    svg: '/assets/icons/email.svg'
  },
  {
    id: 'whatsapp',
    label: 'whatsapp',
    value: '0895341707447',
    href: 'https://wa.me/62895341707447',
    external: true,
    svg: '/assets/icons/whatsapp.svg'
  },
]
</script>

<template>
  <div class="contact-page">
    <div class="container">
      <Navbar :show-brand="false" />

      <main class="contact-layout">
        <!-- Kolom Kiri -->
        <section class="left-col" aria-label="Informasi Kontak">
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

          <h2 class="closing-headline">
            <span class="headline-dark">Let's create something</span>
            <span class="headline-accent">meaningful.</span>
          </h2>
        </section>

        <!-- Kolom Kanan -->
        <section class="right-col">
          <p class="interested-title">interested?</p>
          <div class="illustration-wrap" aria-hidden="true">
            <img :src="illustrationUrl" alt="" class="illustration-img" />
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400;1,500&family=Montserrat:wght@400;500;700;800&display=swap');

.contact-page {
  min-height: 100vh;
  background-color: #f3efe6;
  color: #141414;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow-x: hidden;
}

.container {
  padding: 10px 50px 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.contact-layout {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 32px;
  padding-top: 28px;
}

/* Kolom Kiri */
.left-col {
  display: flex;
  flex-direction: column;
  padding-bottom: 48px;
}

.page-title {
  margin: 0 0 32px;
  font-size: clamp(1.25rem, 1.8vw, 1.9rem);
  font-weight: 400;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #141414;
}

.contact-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.contact-item {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  text-decoration: none;
  color: #141414;
  transition: opacity 0.2s ease;
}

.contact-item:hover {
  opacity: 0.72;
}

.icon-circle {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 1.6px solid #222222;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #1a1a1a;
}

.contact-icon {
  width: 34px;
  height: 34px;
  display: block;
  object-fit: contain;
}

.contact-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-left: 8px;
}

.contact-label {
  font-size: 1.3rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-thickness: 1.5px;
  color: #141414;
}

.contact-value {
  font-size: 1.4rem;
  font-weight: 400;
  color: #2b2b2b;
  letter-spacing: 0.01em;
}

.closing-headline {
  margin: auto 0 0;
  padding-top: 56px;
  display: flex;
  flex-direction: column;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: clamp(2.6rem, 5vw, 4.75rem);
  line-height: 1.05;
}

.headline-dark {
  color: #0b0b0b;
}

.headline-accent {
  color: #936443;
}

/* Kolom Kanan */
.right-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
}

.interested-title {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: 120px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #222222;
  text-align: right;
}

.illustration-wrap {
  width: 550px;
  margin-top: 16px;
  margin-right: 100px;
  pointer-events: none;
}

.illustration-svg,
.illustration-img {
  display: block;
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
}

@media (max-width: 960px) {
  .contact-layout {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .closing-headline {
    padding-top: 40px;
  }

  .right-col {
    align-items: flex-start;
  }

  .interested-title {
    text-align: left;
  }

  .illustration-wrap {
    margin-left: auto;
  }
}

@media (max-width: 720px) {
  .container {
    padding: 10px 24px 0;
  }
}
</style>
