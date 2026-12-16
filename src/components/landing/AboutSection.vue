<template>
  <section id="nosotros" class="about section-padding">
    <div class="container">
      <div class="about__grid">
        <!-- Imagen -->
        <div class="about__visual">
          <div class="about__image">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1100&q=85"
              alt="Motor y componentes automotrices"
              loading="lazy"
            />
          </div>

          <div class="about__image-label">
            <q-icon name="settings" size="25px" />
            <div>
              <strong>CHICAGO JDM</strong>
              <span>Soluciones automotrices</span>
            </div>
          </div>

          <div class="about__decoration"></div>
        </div>

        <!-- Contenido -->
        <div class="about__content">
          <span class="about__eyebrow">
            <span></span>
            SOBRE NOSOTROS
          </span>

          <h2 class="about__title">
            Más que repuestos,
            <span>confianza para tu vehículo.</span>
          </h2>

          <p class="about__description">
            En CHICAGO JDM nos enfocamos en ofrecer soluciones para el sector
            automotriz, con opciones en motores, transmisiones y repuestos para
            diferentes necesidades.
          </p>

          <p class="about__description about__description--secondary">
            Nuestro objetivo es brindarte una atención cercana, acompañamiento y
            alternativas que te ayuden a encontrar lo que necesitas para tu
            vehículo.
          </p>

          <div class="about__features">
            <div class="about__feature">
              <div class="about__feature-icon">
                <q-icon name="verified" size="23px" />
              </div>
              <div>
                <strong>Calidad y respaldo</strong>
                <span>Atención enfocada en tus necesidades.</span>
              </div>
            </div>

            <div class="about__feature">
              <div class="about__feature-icon">
                <q-icon name="engineering" size="23px" />
              </div>
              <div>
                <strong>Asesoría especializada</strong>
                <span>Acompañamiento para encontrar alternativas.</span>
              </div>
            </div>

            <div class="about__feature">
              <div class="about__feature-icon">
                <q-icon name="inventory_2" size="23px" />
              </div>
              <div>
                <strong>Soluciones automotrices</strong>
                <span>Productos para diferentes requerimientos.</span>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/17282260256"
            target="_blank"
            rel="noopener noreferrer"
            class="about__button"
          >
            Conoce nuestros servicios
            <q-icon name="arrow_forward" size="18px" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineOptions({
  name: "AboutSection",
});
</script>

<style lang="scss" scoped>
.about {
  background: #ffffff;

  &__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 85px;
  }

  // Imagen

  &__visual {
    position: relative;
    padding: 0 25px 25px 0;
  }

  &__image {
    position: relative;
    height: 520px;
    overflow: hidden;
    border-radius: 8px;
    background: #e5e7eb;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      filter: saturate(0.75);
      transition: transform 0.5s ease;
    }

    &:hover img {
      transform: scale(1.04);
    }
  }

  &__image-label {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 20px 25px;
    background: var(--color-primary);
    color: #ffffff;
    border-radius: 6px;

    div {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    strong {
      font-size: 13px;
      letter-spacing: 0.5px;
    }

    span {
      font-size: 11px;
      opacity: 0.85;
    }
  }

  &__decoration {
    position: absolute;
    top: -18px;
    right: 5px;
    width: 100px;
    height: 100px;
    border-top: 3px solid var(--color-primary);
    border-right: 3px solid var(--color-primary);
    z-index: 0;
  }

  // Texto

  &__content {
    position: relative;
    z-index: 1;
  }

  &__eyebrow {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-bottom: 22px;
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
    margin: 0 0 24px;
    color: var(--color-dark);
    font-family: var(--font-heading);
    font-size: clamp(34px, 4vw, 49px);
    font-weight: 800;
    line-height: 1.17;
    letter-spacing: -1.5px;

    span {
      display: block;
      color: var(--color-primary);
    }
  }

  &__description {
    margin-bottom: 15px;
    color: #596273;
    font-size: 15px;
    line-height: 1.85;

    &--secondary {
      margin-bottom: 28px;
    }
  }

  // Características

  &__features {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 32px;
  }

  &__feature {
    display: flex;
    align-items: center;
    gap: 15px;

    > div:last-child {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    strong {
      color: var(--color-dark);
      font-size: 14px;
      font-weight: 800;
    }

    span {
      color: var(--color-gray);
      font-size: 13px;
    }
  }

  &__feature-icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 6px;
    background: #fff1f0;
    color: var(--color-primary);
  }

  &__button {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 15px 22px;
    background: var(--color-dark);
    color: #ffffff;
    border-radius: 5px;
    font-size: 13px;
    font-weight: 700;
    transition: all 0.25s ease;

    &:hover {
      background: var(--color-primary);
      transform: translateY(-2px);
    }
  }

  // Responsive

  @media (max-width: 900px) {
    &__grid {
      gap: 45px;
    }

    &__image {
      height: 450px;
    }
  }

  @media (max-width: 768px) {
    &__grid {
      grid-template-columns: 1fr;
      gap: 45px;
    }

    &__visual {
      max-width: 550px;
      width: 100%;
      margin: 0 auto;
    }

    &__image {
      height: 420px;
    }

    &__content {
      max-width: 600px;
    }
  }

  @media (max-width: 480px) {
    &__image {
      height: 340px;
    }

    &__image-label {
      padding: 15px;

      strong {
        font-size: 11px;
      }
    }

    &__title {
      font-size: 36px;
    }

    &__description {
      font-size: 14px;
    }

    &__feature {
      align-items: flex-start;
    }
  }
}
</style>
