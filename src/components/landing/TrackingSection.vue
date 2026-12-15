<template>
  <section id="rastreo" class="tracking-section section-padding">
    <div class="container">
      <div class="tracking-wrapper">
        <!-- Información izquierda -->
        <div class="tracking-info">
          <span class="section-label">SEGUIMIENTO DE ENVÍOS</span>

          <h2>
            Tu pedido,
            <span>siempre a tu alcance.</span>
          </h2>

          <p>
            Consulta el estado de tu envío de manera rápida y sencilla. Ingresa
            tus datos y conoce el recorrido de tu pedido.
          </p>

          <div class="tracking-decoration">
            <q-icon name="local_shipping" size="90px" />
          </div>
        </div>

        <!-- Formulario derecho -->
        <div class="tracking-form-card">
          <div class="form-header">
            <div class="form-icon">
              <q-icon name="location_searching" size="26px" />
            </div>

            <div>
              <h3>Rastrear pedido</h3>
              <p>Ingresa la información de tu envío</p>
            </div>
          </div>

          <q-form @submit.prevent="trackOrder" class="tracking-form">
            <div class="input-group">
              <label>Nombre del destinatario</label>

              <q-input
                v-model="form.name"
                outlined
                dense
                placeholder="Ej. Juan Pérez"
                :rules="[(val) => !!val || 'Ingresa tu nombre']"
              >
                <template v-slot:prepend>
                  <q-icon name="person_outline" />
                </template>
              </q-input>
            </div>

            <div class="input-group">
              <label>Número de guía</label>

              <q-input
                v-model="form.guide"
                outlined
                dense
                placeholder="Ej. SMP123456789"
                :rules="[(val) => !!val || 'Ingresa el número de guía']"
              >
                <template v-slot:prepend>
                  <q-icon name="receipt_long" />
                </template>
              </q-input>
            </div>

            <q-btn
              type="submit"
              label="Rastrear pedido"
              icon-right="search"
              class="tracking-button"
              unelevated
              no-caps
              :loading="loading"
            />
          </q-form>

          <!-- Resultado de la simulación -->
          <div v-if="trackingResult" class="tracking-result">
            <div class="result-header">
              <div>
                <span class="result-label">RESULTADO DE CONSULTA</span>
                <h4>Pedido en camino</h4>
              </div>

              <q-icon name="local_shipping" size="30px" color="positive" />
            </div>

            <div class="result-details">
              <p><strong>Destinatario:</strong> {{ trackingResult.name }}</p>
              <p><strong>Guía:</strong> {{ trackingResult.guide }}</p>
            </div>

            <div class="tracking-timeline">
              <div class="timeline-item completed">
                <div class="timeline-marker">
                  <q-icon name="check" />
                </div>

                <div>
                  <strong>Pedido recibido</strong>
                  <p>Tu pedido ha sido registrado.</p>
                </div>
              </div>

              <div class="timeline-item completed">
                <div class="timeline-marker">
                  <q-icon name="check" />
                </div>

                <div>
                  <strong>Pedido preparado</strong>
                  <p>Tu pedido está listo para el envío.</p>
                </div>
              </div>

              <div class="timeline-item active">
                <div class="timeline-marker">
                  <q-icon name="local_shipping" />
                </div>

                <div>
                  <strong>En camino</strong>
                  <p>Tu pedido se encuentra en tránsito.</p>
                </div>
              </div>

              <div class="timeline-item">
                <div class="timeline-marker">
                  <q-icon name="home" />
                </div>

                <div>
                  <strong>Entregado</strong>
                  <p>Tu pedido llegará próximamente.</p>
                </div>
              </div>
            </div>

            <div class="simulation-notice">
              <q-icon name="info" size="17px" />
              Seguimiento de demostración. Los estados mostrados son simulados.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from "vue";

defineOptions({
  name: "TrackingSection",
});

const form = reactive({
  name: "",
  guide: "",
});

const loading = ref(false);
const trackingResult = ref(null);

let trackingTimer = null;

function trackOrder() {
  if (loading.value) return;

  trackingResult.value = null;
  loading.value = true;

  clearTimeout(trackingTimer);

  trackingTimer = setTimeout(() => {
    trackingResult.value = {
      name: form.name.trim(),
      guide: form.guide.trim().toUpperCase(),
    };

    loading.value = false;
  }, 1800);
}
</script>

<style lang="scss" scoped>
.tracking-section {
  background: #f3f4f6;
}

.tracking-wrapper {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  gap: 70px;
}

.tracking-info {
  .section-label {
    color: #d92d20;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
  }

  h2 {
    margin: 20px 0;
    color: #111827;
    font-family: var(--font-heading);
    font-size: clamp(34px, 4vw, 48px);
    font-weight: 800;
    line-height: 1.15;

    span {
      color: #d92d20;
    }
  }

  > p {
    max-width: 440px;
    color: #6b7280;
    font-size: 16px;
    line-height: 1.8;
  }
}

.tracking-decoration {
  margin-top: 35px;
  color: #d92d20;
  opacity: 0.85;
}

.tracking-form-card {
  padding: 35px;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 15px 45px rgba(17, 24, 39, 0.07);
}

.form-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;

  .form-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 10px;
    background: rgba(217, 45, 32, 0.1);
    color: #d92d20;
  }

  h3 {
    margin: 0 0 5px;
    color: #111827;
    font-size: 22px;
    font-weight: 800;
  }

  p {
    margin: 0;
    color: #6b7280;
    font-size: 13px;
  }
}

.input-group {
  margin-bottom: 20px;

  label {
    display: block;
    margin-bottom: 9px;
    color: #374151;
    font-size: 13px;
    font-weight: 700;
  }
}

.tracking-button {
  width: 100%;
  height: 48px;
  margin-top: 5px;
  border-radius: 7px;
  background: #d92d20;
  color: #ffffff;
  font-weight: 700;
  transition: background 0.3s ease;

  &:hover {
    background: #b91c1c;
  }
}

.tracking-result {
  margin-top: 30px;
  padding-top: 25px;
  border-top: 1px solid #e5e7eb;
  animation: showResult 0.4s ease;
}

.result-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .result-label {
    color: #6b7280;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
  }

  h4 {
    margin: 6px 0 0;
    color: #16a34a;
    font-size: 20px;
    font-weight: 800;
  }
}

.result-details {
  margin: 18px 0;
  padding: 15px;
  border-radius: 8px;
  background: #f9fafb;

  p {
    margin: 5px 0;
    color: #4b5563;
    font-size: 13px;
  }
}

.tracking-timeline {
  margin-top: 25px;
}

.timeline-item {
  position: relative;
  display: flex;
  gap: 15px;
  min-height: 72px;
  color: #9ca3af;

  &:not(:last-child)::before {
    position: absolute;
    top: 32px;
    left: 15px;
    width: 2px;
    height: 40px;
    background: #e5e7eb;
    content: "";
  }

  .timeline-marker {
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #e5e7eb;
    font-size: 16px;
  }

  strong {
    display: block;
    margin: 5px 0;
    font-size: 13px;
  }

  p {
    margin: 0;
    font-size: 12px;
  }

  &.completed {
    color: #16a34a;

    .timeline-marker {
      background: #dcfce7;
    }

    &:not(:last-child)::before {
      background: #16a34a;
    }
  }

  &.active {
    color: #d92d20;

    .timeline-marker {
      background: #fee2e2;
    }
  }
}

.simulation-notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 12px;
  padding: 12px;
  border-radius: 7px;
  background: #eff6ff;
  color: #1d4ed8;
  font-size: 11px;
  line-height: 1.5;
}

@keyframes showResult {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 900px) {
  .tracking-wrapper {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .tracking-decoration {
    display: none;
  }
}

@media (max-width: 600px) {
  .tracking-form-card {
    padding: 22px 18px;
  }
}
</style>
