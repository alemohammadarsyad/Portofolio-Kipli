<script setup>
import Navbar from '@/shared/navbar.vue'

const works = [
  {
    number: '01',
    titleLines: ['Graduation', '&', 'Celebration'],
    description: 'Wisuda, ulang tahun, perayaan, pesta, dan momen spesial.',
    image: '/assets/images/kipli porto (1).jpg',
  },
  {
    number: '02',
    titleLines: ['Music', '&', 'Performance'],
    description: 'Konser, event musik, pertunjukan, dan penampilan panggung.',
    image: '/assets/images/kipli porto (2).jpg',
  },
  {
    number: '03',
    titleLines: ['Sports', '&', 'Action'],
    description: 'Sepak bola, pertandingan, kompetisi, dan aktivitas olahraga.',
    image: '/assets/images/kipli porto (3).jpg',
  },
  {
    number: '04',
    titleLines: ['Festival', '&', 'Community'],
    description: 'Festival, kegiatan masyarakat, dan acara komunitas.',
    image: '/assets/images/kipli porto (4).jpg',
  },
  {
    number: '05',
    titleLines: ['Portrait', '&', 'People'],
    description: 'Portrait individu, candid, human interest, dan foto personal.',
    image: '/assets/images/kipli porto (5).jpg',
  },
  {
    number: '06',
    titleLines: ['Event', '&', 'Documentation'],
    description:
      'Seminar, acara formal, gathering, dokumentasi organisasi, dan berbagai kegiatan lainnya.',
    image: '/assets/images/kipli porto (6).jpg',
  },
]
</script>

<template>
  <div class="works-page">
    <div class="container">
      <Navbar theme="dark" :show-brand="false" />

      <!-- Works Content -->
      <main class="works-content">
        <h1 class="page-title">WORKS</h1>

        <section class="works-grid" aria-label="Kategori Karya Fotografi">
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
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@400;500;700;800&display=swap');

.works-page {
  min-height: 100vh;
  background-color: #000000;
  color: #ffffff;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
}

.container {
  padding: 10px 50px 64px;
}

/* Title */
.works-content {
  padding-top: 28px;
}

.page-title {
  margin-top: 28px;
  margin-bottom: 48px;
  margin-left: 28px;
  font-size: 30px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #ffffff;
}

/* Grid */
.works-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 30px 48px;
}

.work-item {
  display: flex;
  flex-direction: column;
}

/* Card */
.work-card {
  position: relative;
  height: 250px;
  padding: 10px;
  background-color: #ffffff;
  border: 5px solid #8a5e3e;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease;
}

.work-card:hover {
  transform: translateY(-4px);
  border-color: #b47d56;
}

.card-image {
  position: absolute;
  top: 0;
  right: 0;
  width: 72%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.06);
  transition: transform 0.35s ease;
}

.work-card:hover .card-image {
  transform: scale(1.04);
}

/* Gradasi putih dari kiri ke transparan di kanan agar teks terbaca jelas */
.card-fade {
  position: absolute;
  inset: 2;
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
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  color: #111111;
}

.card-number {
  font-family: 'Montserrat', sans-serif;
  font-size: 48px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #0d0d0d;
  margin-bottom: 10px;
}

.card-title {
  margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 38px;
  font-weight: 800;
  line-height: 1.2;
  color: #141414;
}

.title-line {
  display: block;
}

/* Description */
.work-description {
  margin: 12px 2px 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 24px;
  font-weight: 900;
  line-height: 1.4;
  letter-spacing: 0.01em;
  color: #e8e8e8;
  text-align: justify;
}

@media (max-width: 1024px) {
  .works-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .works-grid {
    grid-template-columns: 1fr;
  }
}
</style>
