<template>
  <section id="productos" class="products section-padding">
    <div class="container">
      <!-- Encabezado -->
      <div class="products__header">
        <div class="products__heading">
          <span class="products__eyebrow">
            <span></span>
            NUESTROS PRODUCTOS
          </span>

          <h2 class="products__title">
            Soluciones para cada
            <span>necesidad automotriz.</span>
          </h2>

          <p class="products__description">
            Explora nuestras principales categorías y encuentra alternativas
            para tu vehículo.
          </p>
        </div>

        <a href="#contacto" class="products__all-link">
          Solicitar información
          <q-icon name="arrow_forward" size="18px" />
        </a>
      </div>

      <!-- Tarjetas -->
      <div class="products__grid">
        <article
          v-for="product in products"
          :key="product.id"
          class="products__card"
          role="button"
          tabindex="0"
          @click="openProduct(product)"
          @keydown.enter.prevent="openProduct(product)"
          @keydown.space.prevent="openProduct(product)"
        >
          <div class="products__image">
            <img :src="product.image" :alt="product.imageAlt" loading="lazy" />

            <span class="products__number">
              {{ product.number }}
            </span>

            <div class="products__overlay">
              <q-icon name="visibility" size="30px" />
              <span>Ver detalles</span>
            </div>
          </div>

          <div class="products__card-content">
            <div class="products__card-heading">
              <h3>{{ product.name }}</h3>

              <div class="products__icon">
                <q-icon :name="product.icon || 'settings'" size="21px" />
              </div>
            </div>

            <p>{{ product.description }}</p>

            <span class="products__link">
              Consultar disponibilidad
              <q-icon name="arrow_forward" size="17px" />
            </span>
          </div>
        </article>
      </div>

      <!-- Pie de sección -->
      <div class="products__footer">
        <span>
          <q-icon name="info_outline" size="18px" />
          ¿Buscas un producto específico?
        </span>

        <a
          href="https://wa.me/17282260256"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-whatsapp"
          >Hablemos de lo que necesitas</a
        >
      </div>
    </div>

    <!-- Modal de detalles -->
    <q-dialog v-model="dialogOpen">
      <q-card v-if="selectedProduct" class="products__dialog">
        <div class="products__dialog-header">
          <div>
            <span class="products__dialog-label"> DETALLES DEL PRODUCTO </span>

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
          v-if="selectedProduct.images?.length"
          v-model="currentSlide"
          animated
          arrows
          navigation
          swipeable
          infinite
          height="350px"
          class="products__carousel"
        >
          <q-carousel-slide
            v-for="(image, index) in selectedProduct.images"
            :key="index"
            :name="index"
            class="products__carousel-slide"
          >
            <div class="products__carousel-container">
              <img
                :src="image"
                :alt="`Fotografía ${index + 1} de ${selectedProduct.name}`"
                class="products__carousel-image"
              />
            </div>
          </q-carousel-slide>
        </q-carousel>

        <div v-else class="products__no-image">
          <q-icon name="image_not_supported" size="40px" />
          <span>No hay fotografías disponibles.</span>
        </div>

        <div class="products__dialog-content">
          <h3>{{ selectedProduct.name }}</h3>

          <p>{{ selectedProduct.description }}</p>

          <a
            :href="`https://wa.me/17282260256?text=${encodeURIComponent(
              'Hola, estoy interesado en el motor ' + selectedProduct.name
            )}`"
            target="_blank"
            rel="noopener noreferrer"
            class="products__dialog-contact"
          >
            <q-icon name="chat" />
            Consultar disponibilidad
          </a>
        </div>
      </q-card>
    </q-dialog>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { products } from "src/data/products.js";

defineOptions({
  name: "ProductsSection",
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
.products {
  background: #f7f8fa;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 30px;
    margin-bottom: 50px;
  }

  &__heading {
    max-width: 650px;
  }

  &__eyebrow {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-bottom: 20px;
    color: var(--color-primary);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;

    span {
      width: 30px;
      height: 2px;
      background: var(--color-primary);
    }
  }

  &__title {
    margin: 0 0 18px;
    color: var(--color-dark);
    font-family: var(--font-heading);
    font-size: clamp(34px, 4vw, 48px);
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -1.5px;

    span {
      display: block;
      color: var(--color-primary);
    }
  }

  &__description {
    max-width: 530px;
    color: var(--color-gray);
    font-size: 15px;
    line-height: 1.8;
  }

  &__all-link {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
    padding-bottom: 8px;
    color: var(--color-dark);
    font-size: 13px;
    font-weight: 700;
    transition: color 0.2s ease;

    &:hover {
      color: var(--color-primary);
    }
  }

  // Grid

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;
  }

  // Cards

  &__card {
    min-width: 0;
    overflow: hidden;
    background: #ffffff;
    border: 1px solid #e9ebef;
    border-radius: 7px;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    &:hover {
      transform: translateY(-7px);
      box-shadow: 0 18px 40px rgba(17, 24, 39, 0.09);

      .products__image img {
        transform: scale(1.06);
      }

      .products__overlay {
        opacity: 1;
      }

      .products__link {
        color: var(--color-primary);
      }
    }

    &:focus-visible {
      outline: 3px solid var(--color-primary);
      outline-offset: 3px;
    }
  }

  &__image {
    position: relative;
    height: 260px;
    overflow: hidden;
    background: #e5e7eb;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: saturate(0.75);
      transition: transform 0.5s ease;
    }
  }

  &__number {
    position: absolute;
    top: 18px;
    left: 18px;
    padding: 7px 11px;
    background: rgba(17, 24, 39, 0.85);
    color: white;
    border-radius: 3px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  &__overlay {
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

  &__card-content {
    padding: 25px;

    > p {
      min-height: 75px;
      margin: 12px 0 22px;
      color: var(--color-gray);
      font-size: 13px;
      line-height: 1.8;
    }
  }

  &__card-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;

    h3 {
      margin: 0;
      color: var(--color-dark);
      font-family: var(--font-heading);
      font-size: 23px;
      font-weight: 800;
    }
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    background: #fff1f0;
    color: var(--color-primary);
    border-radius: 5px;
  }

  &__link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 17px;
    border-top: 1px solid #eceef1;
    color: var(--color-dark);
    font-size: 12px;
    font-weight: 800;
    transition: color 0.2s ease;
  }

  // Footer

  &__footer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-top: 42px;
    padding: 20px;
    background: #ffffff;
    border: 1px solid #e9ebef;
    border-radius: 5px;

    span {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--color-gray);
      font-size: 13px;
    }

    a {
      color: var(--color-primary);
      font-size: 13px;
      font-weight: 800;
    }
  }

  // Modal

  &__dialog {
    width: 700px;
    max-width: 95vw;
    overflow: hidden;
    border-radius: 12px;
  }

  &__dialog-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 15px;
    padding: 25px 25px 20px;

    h2 {
      margin: 8px 0 0;
      color: var(--color-dark);
      font-size: 22px;
      font-weight: 800;
      line-height: 1.35;
    }
  }

  &__dialog-label {
    color: var(--color-primary);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.5px;
  }

  &__carousel {
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    background: #111827;
  }

  &__carousel-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    overflow: hidden;
  }

  &__carousel-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  &__carousel-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
  }

  &__no-image {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    height: 260px;
    background: #111827;
    color: #fff;
  }

  &__dialog-content {
    padding: 25px;

    h3 {
      margin: 0 0 10px;
      color: var(--color-dark);
      font-size: 19px;
      font-weight: 800;
    }

    p {
      margin: 0 0 20px;
      color: var(--color-gray);
      font-size: 14px;
      line-height: 1.7;
    }
  }

  &__dialog-contact {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    width: 100%;
    padding: 14px 20px;
    border-radius: 6px;
    background: var(--color-primary);
    color: #fff;
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.9;
    }
  }

  // Responsive

  @media (max-width: 900px) {
    &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &__card:last-child {
      grid-column: 1 / -1;
    }

    &__image {
      height: 240px;
    }
  }

  @media (max-width: 600px) {
    &__header {
      align-items: flex-start;
      flex-direction: column;
      margin-bottom: 35px;
    }

    &__all-link {
      padding-bottom: 0;
    }

    &__grid {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    &__card:last-child {
      grid-column: auto;
    }

    &__image {
      height: 250px;
    }

    &__card-content {
      padding: 22px;

      > p {
        min-height: auto;
      }
    }

    &__title {
      font-size: 36px;
    }

    &__footer {
      align-items: flex-start;
      flex-direction: column;
    }

    &__dialog-header {
      padding: 20px 18px 15px;

      h2 {
        font-size: 18px;
      }
    }

    &__carousel {
      height: 260px !important;
    }

    &__dialog-content {
      padding: 20px 18px;
    }
  }
}
</style>
