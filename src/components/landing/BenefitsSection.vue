<template>
  <section id="beneficios" class="benefits-section section-padding">
    <div class="container">
      <div class="benefits-header">
        <span class="section-label">¿POR QUÉ ELEGIRNOS?</span>

        <h2>Comprometidos con la calidad y el rendimiento.</h2>

        <p>
          Buscamos ofrecer soluciones automotrices que respondan a las
          necesidades de nuestros clientes, con atención especializada y
          productos de calidad.
        </p>
      </div>

      <div class="benefits-grid">
        <article class="benefit-card">
          <div class="benefit-icon">
            <q-icon name="verified" size="32px" />
          </div>

          <h3>Calidad y respaldo</h3>

          <p>
            Productos seleccionados para ofrecer confianza, durabilidad y un
            buen rendimiento.
          </p>
        </article>

        <article class="benefit-card">
          <div class="benefit-icon">
            <q-icon name="support_agent" size="32px" />
          </div>

          <h3>Asesoría especializada</h3>

          <p>
            Te orientamos para encontrar las soluciones y los componentes
            adecuados para tu vehículo.
          </p>
        </article>

        <article class="benefit-card">
          <div class="benefit-icon">
            <q-icon name="inventory_2" size="32px" />
          </div>

          <h3>Variedad de productos</h3>

          <p>
            Diferentes alternativas en motores, transmisiones y repuestos
            automotrices.
          </p>
        </article>

        <article class="benefit-card">
          <div class="benefit-icon">
            <q-icon name="handshake" size="32px" />
          </div>

          <h3>Atención confiable</h3>

          <p>
            Nos enfocamos en brindar una experiencia de compra clara, cercana y
            satisfactoria.
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
defineOptions({
  name: "BenefitsSection",
});
</script>

<style lang="scss" scoped>
.benefits-section {
  background: #111827;
  color: #ffffff;
}

.benefits-header {
  max-width: 720px;
  margin: 0 auto 55px;
  text-align: center;

  .section-label {
    display: inline-block;
    margin-bottom: 18px;
    color: #f04438;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
  }

  h2 {
    margin: 0 0 20px;
    font-family: var(--font-heading);
    font-size: clamp(30px, 4vw, 44px);
    font-weight: 800;
    line-height: 1.2;
  }

  p {
    margin: 0;
    color: #9ca3af;
    font-size: 16px;
    line-height: 1.8;
  }
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.benefit-card {
  padding: 32px 25px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 12px;
  background: #1f2937;
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: #d92d20;
  }

  .benefit-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 62px;
    height: 62px;
    margin-bottom: 25px;
    border-radius: 10px;
    background: rgba(217, 45, 32, 0.12);
    color: #f04438;
  }

  h3 {
    margin: 0 0 14px;
    font-size: 19px;
    font-weight: 700;
  }

  p {
    margin: 0;
    color: #9ca3af;
    font-size: 14px;
    line-height: 1.8;
  }
}

@media (max-width: 1024px) {
  .benefits-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .benefits-grid {
    grid-template-columns: 1fr;
  }

  .benefit-card {
    padding: 26px 22px;
  }
}
</style>
