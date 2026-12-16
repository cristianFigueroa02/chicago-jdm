<template>
  <section id="resenas" class="reviews-section">
    <div class="reviews-container">
      <div class="reviews-header">
        <span class="reviews-tag">OPINIONES</span>

        <h2>
          La confianza se construye
          <span>con resultados.</span>
        </h2>

        <p>
          Conoce las experiencias de quienes han confiado en nosotros para
          encontrar su motor.
        </p>

        <div class="reviews-rating">
          <div class="stars">
            <q-icon v-for="star in 5" :key="star" name="star" />
          </div>
          <span>Experiencias de nuestros clientes</span>
        </div>
      </div>

      <div class="reviews-grid">
        <article v-for="review in reviews" :key="review.id" class="review-card">
          <div class="review-top">
            <div class="review-avatar">
              {{ review.initials }}
            </div>

            <div class="review-user">
              <h3>{{ review.name }}</h3>
              <span>{{ review.type }}</span>
            </div>

            <q-icon name="format_quote" class="quote-icon" />
          </div>

          <div class="review-stars">
            <q-icon v-for="star in 5" :key="star" name="star" />
          </div>

          <p class="review-comment">
            {{ review.comment }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const reviews = [
  {
    id: 1,
    initials: "JM",
    name: "Juan M.",
    type: "Compra de motor Chevrolet",
    comment:
      "Excelente atención y asesoría. Encontré el motor que necesitaba para mi vehículo y recibí muy buena orientación durante el proceso.",
  },
  {
    id: 2,
    initials: "CR",
    name: "Carlos R.",
    type: "Compra de motor Dodge",
    comment:
      "Muy buena experiencia. Me ayudaron a identificar el motor compatible con mi camioneta y resolvieron todas mis dudas.",
  },
  {
    id: 3,
    initials: "DL",
    name: "David L.",
    type: "Compra de motor Honda",
    comment:
      "Destaco la atención y la disposición para explicar las características del motor. Una experiencia de compra muy agradable.",
  },
  {
    id: 4,
    initials: "AP",
    name: "Andrés P.",
    type: "Compra de motor Ford",
    comment:
      "Encontré una buena opción para mi vehículo. La comunicación fue clara y recibí acompañamiento durante la compra.",
  },
];
</script>

<style scoped lang="scss">
.reviews-section {
  padding: 100px 24px;
  background: #111827;
  color: #fff;
}

.reviews-container {
  max-width: 1200px;
  margin: 0 auto;
}

.reviews-header {
  max-width: 700px;
  margin: 0 auto 55px;
  text-align: center;
}

.reviews-tag {
  display: inline-block;
  padding: 8px 16px;
  margin-bottom: 20px;
  border: 1px solid rgba(217, 45, 32, 0.4);
  border-radius: 30px;
  color: #f04438;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
}

.reviews-header h2 {
  margin: 0 0 18px;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 800;
  line-height: 1.15;
}

.reviews-header h2 span {
  display: block;
  color: #f04438;
}

.reviews-header p {
  margin: 0;
  color: #9ca3af;
  font-size: 16px;
  line-height: 1.7;
}

.reviews-rating {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 25px;
  flex-wrap: wrap;
}

.stars,
.review-stars {
  display: flex;
  gap: 4px;
  color: #fbbf24;
}

.stars {
  font-size: 19px;
}

.reviews-rating span {
  color: #d1d5db;
  font-size: 13px;
}

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.review-card {
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  background: #1f2937;
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.review-card:hover {
  transform: translateY(-5px);
  border-color: rgba(217, 45, 32, 0.55);
}

.review-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.review-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #991b1b;
  color: #fff;
  font-size: 14px;
  font-weight: 800;
}

.review-user {
  flex: 1;
}

.review-user h3 {
  margin: 0 0 5px;
  font-size: 16px;
  font-weight: 700;
}

.review-user span {
  color: #9ca3af;
  font-size: 12px;
}

.quote-icon {
  color: #f04438;
  font-size: 32px;
  opacity: 0.8;
}

.review-stars {
  margin: 23px 0 15px;
  font-size: 17px;
}

.review-comment {
  margin: 0;
  color: #d1d5db;
  font-size: 14px;
  line-height: 1.8;
}

@media (max-width: 650px) {
  .reviews-section {
    padding: 75px 18px;
  }

  .reviews-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .review-card {
    padding: 23px;
  }

  .reviews-header {
    margin-bottom: 38px;
  }
}
</style>
