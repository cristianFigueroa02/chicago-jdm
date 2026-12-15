<template>
  <q-page class="products-page">
    <!-- Encabezado -->
    <section class="products-hero">
      <div class="container">
        <span class="section-label">NUESTRO CATÁLOGO</span>

        <h1>
          Encuentra el motor ideal
          <span>para tu vehículo.</span>
        </h1>

        <p>
          Conoce nuestro catálogo de motores para diferentes marcas y modelos.
          Consulta disponibilidad y recibe asesoría personalizada.
        </p>

        <a href="/#" class="back-link">
          <q-icon name="arrow_back" />
          Volver al inicio
        </a>
      </div>
    </section>

    <!-- Catálogo de motores -->
    <section class="products-catalog section-padding">
      <div class="container">
        <div class="catalog-heading">
          <div>
            <span class="section-label">CHICAGO JDM</span>
            <h2>Nuestros motores</h2>
          </div>

          <p>
            Explora nuestras opciones de motores y selecciona uno para conocer
            más detalles.
          </p>
        </div>

        <div class="products-grid">
          <article
            v-for="product in products"
            :key="product.id"
            class="product-card"
            role="button"
            tabindex="0"
            @click="openProduct(product)"
            @keydown.enter.prevent="openProduct(product)"
            @keydown.space.prevent="openProduct(product)"
          >
            <div class="product-image">
              <img
                :src="product.image"
                :alt="product.imageAlt"
                loading="lazy"
              />

              <span class="product-number">
                {{ product.number }}
              </span>

              <div class="image-overlay">
                <q-icon name="visibility" size="30px" />
                <span>Ver detalles</span>
              </div>
            </div>

            <div class="product-content">
              <div class="product-icon">
                <q-icon name="settings" size="23px" />
              </div>

              <h3>{{ product.name }}</h3>

              <p>{{ product.description }}</p>

              <span class="product-link">
                Ver motor
                <q-icon name="arrow_forward" />
              </span>
            </div>
          </article>
        </div>

        <!-- Contacto -->
        <div class="catalog-contact">
          <div>
            <h2>¿Buscas un motor específico?</h2>
            <p>
              Escríbenos y te ayudaremos a encontrar el motor que necesitas.
            </p>
          </div>

          <a
            href="https://wa.me/17282260256"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-button"
          >
            <q-icon name="chat" />
            Hablar con un asesor
          </a>
        </div>
      </div>
    </section>

    <!-- Modal de detalles del motor -->
    <q-dialog v-model="dialogOpen">
      <q-card v-if="selectedProduct" class="product-dialog">
        <div class="dialog-header">
          <div>
            <span class="section-label">DETALLES DEL PRODUCTO</span>
            <h2>{{ selectedProduct.name }}</h2>
          </div>

          <q-btn
            flat
            round
            dense
            icon="close"
            color="grey-7"
            aria-label="Cerrar modal"
            @click="dialogOpen = false"
          />
        </div>

        <!-- Galería de imágenes -->
        <q-carousel
          v-model="currentSlide"
          animated
          arrows
          navigation
          swipeable
          infinite
          height="350px"
          class="product-carousel"
        >
          <q-carousel-slide
            v-for="(image, index) in selectedProduct.images"
            :key="index"
            :name="index"
            class="carousel-image-slide"
          >
            <div class="carousel-image-container">
              <img
                :src="image"
                :alt="`Fotografía ${index + 1} de ${selectedProduct.name}`"
                class="carousel-image"
              />
            </div>
          </q-carousel-slide>
        </q-carousel>

        <div class="dialog-content">
          <h3>{{ selectedProduct.name }}</h3>

          <p>{{ selectedProduct.description }}</p>

          <span class="image-note">
            <q-icon name="info" />
            Imágenes de referencia. Fotografías reales próximamente.
          </span>

          <a
            :href="`https://wa.me/17282260256?text=${encodeURIComponent(
              'Hola, estoy interesado en el motor ' + selectedProduct.name
            )}`"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-button dialog-contact"
          >
            <q-icon name="chat" />
            Consultar disponibilidad
          </a>
        </div>
      </q-card>
    </q-dialog>

    <AppFooter />
  </q-page>
</template>

<script setup>
import { ref } from "vue";
import { products } from "../data/products.js";
import AppFooter from "components/layout/AppFooter.vue";

defineOptions({
  name: "ProductsPage",
});

const dialogOpen = ref(false);
const selectedProduct = ref(null);
const currentSlide = ref(0);

function openProduct(product) {
  selectedProduct.value = product;
  currentSlide.value = 0;
  dialogOpen.value = true;
}
</script>

<style lang="scss" scoped>
.products-page {
  width: 100%;
  overflow: hidden;
}

.products-hero {
  padding: 95px 0 85px;
  background: #111827;
  color: #fff;

  .section-label {
    color: #f04438;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
  }

  h1 {
    max-width: 750px;
    margin: 20px 0;
    font-family: var(--font-heading);
    font-size: clamp(36px, 5vw, 58px);
    font-weight: 800;
    line-height: 1.15;

    span {
      color: #f04438;
    }
  }

  p {
    max-width: 600px;
    color: #9ca3af;
    font-size: 16px;
    line-height: 1.8;
  }
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 22px;
  color: #fff;
  font-size: 14px;
  text-decoration: none;

  &:hover {
    color: #f04438;
  }
}

.products-catalog {
  background: #f9fafb;
}

.catalog-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 30px;
  margin-bottom: 45px;

  .section-label {
    color: #d92d20;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
  }

  h2 {
    margin: 12px 0 0;
    color: #111827;
    font-family: var(--font-heading);
    font-size: clamp(28px, 4vw, 38px);
    font-weight: 800;
  }

  > p {
    max-width: 350px;
    margin: 0;
    color: #6b7280;
    font-size: 14px;
    line-height: 1.7;
  }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;
}

.product-card {
  overflow: hidden;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 30px rgba(17, 24, 39, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 15px 35px rgba(17, 24, 39, 0.12);
  }

  &:focus-visible {
    outline: 3px solid #d92d20;
    outline-offset: 3px;
  }
}

.product-image {
  position: relative;
  height: 235px;
  overflow: hidden;
  background: #e5e7eb;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  .product-number {
    position: absolute;
    top: 15px;
    left: 15px;
    padding: 7px 11px;
    border-radius: 5px;
    background: #d92d20;
    color: #fff;
    font-size: 12px;
    font-weight: 800;
  }
}

.image-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(17, 24, 39, 0.65);
  color: #fff;
  opacity: 0;
  transition: opacity 0.3s ease;
  font-size: 13px;
  font-weight: 700;
}

.product-card:hover {
  .product-image img {
    transform: scale(1.05);
  }

  .image-overlay {
    opacity: 1;
  }
}

.product-content {
  position: relative;
  padding: 28px 25px;

  .product-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    margin-top: -51px;
    margin-bottom: 20px;
    position: relative;
    border: 4px solid #fff;
    border-radius: 9px;
    background: #d92d20;
    color: #fff;
    box-sizing: content-box;
  }

  h3 {
    min-height: 50px;
    margin: 0 0 12px;
    color: #111827;
    font-size: 19px;
    font-weight: 800;
    line-height: 1.35;
  }

  p {
    min-height: 72px;
    margin: 0 0 22px;
    color: #6b7280;
    font-size: 14px;
    line-height: 1.7;
  }
}

.product-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: #d92d20;
  font-size: 13px;
  font-weight: 800;
}

.catalog-contact {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  margin-top: 65px;
  padding: 35px;
  border-radius: 12px;
  background: #111827;
  color: #fff;

  h2 {
    margin: 0 0 10px;
    font-size: 22px;
    font-weight: 800;
  }

  p {
    margin: 0;
    color: #9ca3af;
    font-size: 14px;
    line-height: 1.6;
  }
}

.contact-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 9px;
  padding: 14px 20px;
  border: none;
  border-radius: 6px;
  background: #d92d20;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #b91c1c;
  }
}

/* Modal */
.product-dialog {
  width: 700px;
  max-width: 95vw;
  overflow: hidden;
  border-radius: 12px;
}

.dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
  padding: 25px 25px 20px;

  .section-label {
    color: #d92d20;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.5px;
  }

  h2 {
    margin: 8px 0 0;
    color: #111827;
    font-size: 22px;
    font-weight: 800;
    line-height: 1.35;
  }
}

/* Carrusel adaptable: evita desbordamiento horizontal */
.product-carousel {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  background: #111827;
}

.carousel-image-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  overflow: hidden;
}

.carousel-image-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.carousel-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

.dialog-content {
  padding: 25px;

  h3 {
    margin: 0 0 10px;
    color: #111827;
    font-size: 19px;
    font-weight: 800;
  }

  p {
    margin: 0 0 18px;
    color: #6b7280;
    font-size: 14px;
    line-height: 1.7;
  }
}

.image-note {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 20px;
  color: #9ca3af;
  font-size: 12px;
}

.dialog-contact {
  width: 100%;
}

@media (max-width: 900px) {
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .products-hero {
    padding: 70px 0;
  }

  .catalog-heading,
  .catalog-contact {
    align-items: flex-start;
    flex-direction: column;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }

  .product-image {
    height: 220px;
  }

  .catalog-contact {
    padding: 25px 20px;
  }

  .contact-button {
    width: 100%;
  }

  .dialog-header {
    padding: 20px 18px 15px;

    h2 {
      font-size: 18px;
    }
  }

  .product-carousel {
    height: 260px !important;
  }

  .dialog-content {
    padding: 20px 18px;
  }
}
</style>
