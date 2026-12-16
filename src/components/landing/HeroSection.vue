<template>
  <section id="inicio" class="hero">
    <div class="hero__background"></div>
    <div class="hero__overlay"></div>

    <div class="container hero__container">
      <div class="hero__content">
        <span class="hero__eyebrow">
          <span class="hero__eyebrow-line"></span>
          SOLUCIONES PARA EL SECTOR AUTOMOTRIZ
        </span>

        <h1 class="hero__title">
          Potencia y confianza
          <span>para cada motor.</span>
        </h1>

        <p class="hero__description">
          Encuentra motores, transmisiones y repuestos para tus necesidades
          automotrices. Calidad, respaldo y atención especializada en un solo
          lugar.
        </p>

        <div class="hero__actions">
          <a href="#productos" class="hero__button hero__button--primary">
            Explorar productos
            <q-icon name="arrow_forward" size="19px" />
          </a>

          <a
            href="https://wa.me/17282260256"
            target="_blank"
            rel="noopener noreferrer"
            class="hero__button hero__button--secondary"
          >
            Contáctanos
          </a>
        </div>
      </div>

      <div class="hero__bottom">
        <span>CHICAGO JDM</span>

        <div class="hero__scroll">
          <span>DESCUBRE MÁS</span>
          <q-icon name="south" size="17px" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineOptions({
  name: "HeroSection",
});
</script>

<style lang="scss" scoped>
.hero {
  position: relative;
  min-height: 680px;
  height: calc(100vh - 82px);
  max-height: 850px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #111827;
  color: #ffffff;

  &__background {
    position: absolute;
    inset: 0;
    background-image: url("https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2000&q=85");
    background-position: center;
    background-size: cover;
    filter: brightness(0.75) saturate(0.65);
    transform: scale(1.02);
  }

  &__overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        90deg,
        rgba(12, 17, 27, 0.96) 0%,
        rgba(12, 17, 27, 0.86) 38%,
        rgba(12, 17, 27, 0.45) 72%,
        rgba(12, 17, 27, 0.3) 100%
      ),
      linear-gradient(0deg, rgba(12, 17, 27, 0.55) 0%, transparent 30%);
  }

  &__container {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 100%;
    padding-top: 70px;
    padding-bottom: 35px;
  }

  &__content {
    max-width: 760px;
    padding-bottom: 100px;
  }

  &__eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
    color: rgba(255, 255, 255, 0.82);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2.5px;
  }

  &__eyebrow-line {
    width: 34px;
    height: 2px;
    background: var(--color-primary);
  }

  &__title {
    font-family: var(--font-heading);
    font-size: clamp(44px, 6vw, 76px);
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -2.5px;
    margin: 0 0 25px;

    span {
      display: block;
      color: #e45b50;
    }
  }

  &__description {
    max-width: 570px;
    color: rgba(255, 255, 255, 0.76);
    font-size: 17px;
    line-height: 1.8;
    margin-bottom: 36px;
  }

  &__actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
  }

  &__button {
    min-height: 54px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 0 25px;
    border-radius: 5px;
    font-size: 14px;
    font-weight: 700;
    transition: all 0.25s ease;

    &--primary {
      color: white;
      background: var(--color-primary);

      &:hover {
        background: var(--color-primary-hover);
        transform: translateY(-3px);
      }
    }

    &--secondary {
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.5);
      background: rgba(255, 255, 255, 0.04);

      &:hover {
        background: white;
        color: #111827;
      }
    }
  }

  &__bottom {
    position: absolute;
    bottom: 28px;
    left: 24px;
    right: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: rgba(255, 255, 255, 0.55);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 2px;
  }

  &__scroll {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  @media (max-width: 768px) {
    min-height: 650px;
    height: calc(100svh - 70px);

    &__background {
      background-position: 60% center;
    }

    &__overlay {
      background: linear-gradient(
        90deg,
        rgba(12, 17, 27, 0.93),
        rgba(12, 17, 27, 0.72)
      );
    }

    &__container {
      padding-top: 50px;
      padding-bottom: 90px;
    }

    &__content {
      padding-bottom: 30px;
    }

    &__title {
      font-size: clamp(42px, 10vw, 60px);
      letter-spacing: -1.5px;
    }

    &__description {
      font-size: 15px;
    }
  }

  @media (max-width: 480px) {
    min-height: 620px;

    &__eyebrow {
      font-size: 10px;
      letter-spacing: 1.5px;
    }

    &__title {
      font-size: 43px;
    }

    &__actions {
      align-items: stretch;
      flex-direction: column;
    }

    &__button {
      width: 100%;
    }

    &__bottom {
      left: 16px;
      right: 16px;
      font-size: 9px;
    }
  }
}
</style>
