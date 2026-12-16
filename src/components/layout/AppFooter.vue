<template>
  <footer id="contacto" class="app-footer">
    <div class="footer-main container">
      <!-- Información de la empresa -->
      <div class="footer-brand">
        <a
          href="/#inicio"
          class="brand-logo"
          @click.prevent="handleNavigation('inicio')"
        >
          <q-icon name="settings" size="34px" />

          <div>
            <strong>CHICAGO JDM</strong>
            <span>PARTS & ENGINES</span>
          </div>
        </a>

        <p>
          Soluciones automotrices, motores, transmisiones y repuestos para
          quienes buscan calidad y confianza.
        </p>

        <a
          href="https://wa.me/17282260256"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-whatsapp"
        >
          <q-icon name="chat" size="19px" />
          Contáctanos por WhatsApp
        </a>
      </div>

      <!-- Navegación -->
      <div class="footer-links">
        <h3>Explora</h3>

        <a href="/#inicio" @click.prevent="handleNavigation('inicio')">
          Inicio
        </a>

        <a href="/#nosotros" @click.prevent="handleNavigation('nosotros')">
          Nosotros
        </a>

        <a href="/#productos" @click.prevent="handleNavigation('productos')">
          Productos
        </a>
        <a href="/#resenas" @click.prevent="handleNavigation('resenas')">
          Reseñas
        </a>

        <a href="/#rastreo" @click.prevent="handleNavigation('rastreo')">
          Rastrear pedido
        </a>
        <a href="/#contacto" @click.prevent="handleNavigation('contacto')">
          Contacto
        </a>
        <div>
          <p>Numero telefonico: 847-200-7799</p>
        </div>
      </div>

      <!-- Horarios -->
      <div class="footer-schedule">
        <h3>Horarios de atención</h3>

        <div class="schedule-list">
          <div class="schedule-item">
            <span>Sábado</span>
            <strong>9:00 a. m. – 3:00 p. m.</strong>
          </div>

          <div class="schedule-item">
            <span>Domingo</span>
            <strong class="closed">Cerrado</strong>
          </div>

          <div class="schedule-item">
            <span>Lunes</span>
            <strong>9:00 a. m. – 6:00 p. m.</strong>
          </div>

          <div class="schedule-item">
            <span>Martes</span>
            <strong>9:00 a. m. – 6:00 p. m.</strong>
          </div>

          <div class="schedule-item">
            <span>Miércoles</span>
            <strong>9:00 a. m. – 6:00 p. m.</strong>
          </div>

          <div class="schedule-item">
            <span>Jueves</span>
            <strong>9:00 a. m. – 6:00 p. m.</strong>
          </div>

          <div class="schedule-item">
            <span>Viernes</span>
            <strong>9:00 a. m. – 6:00 p. m.</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Parte inferior -->
    <div class="footer-bottom">
      <div class="container footer-bottom-content">
        <p>© 2020 CHICAGO JDM. Todos los derechos reservados.</p>

        <span>Potencia, calidad y confianza.</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";

defineOptions({
  name: "AppFooter",
});

const router = useRouter();
const route = useRoute();

const currentYear = computed(() => new Date().getFullYear());

async function handleNavigation(sectionId) {
  // Si estamos en otra página, primero regresamos al inicio.
  if (route.path !== "/") {
    await router.push("/");
  }

  await nextTick();

  // Esperamos a que Vue renderice la página principal.
  requestAnimationFrame(() => {
    scrollToSection(sectionId);
  });
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);

  if (!section) {
    console.error(`No se encontró la sección: ${sectionId}`);
    return;
  }

  const navbarHeight = document.querySelector(".navbar")?.offsetHeight || 82;

  const sectionPosition = section.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: sectionPosition - navbarHeight,
    behavior: "smooth",
  });
}
</script>

<style lang="scss" scoped>
.app-footer {
  background: #111827;
  color: #ffffff;
}

.footer-main {
  display: grid;
  grid-template-columns: 1.1fr 0.7fr 1.2fr;
  gap: 65px;
  padding-top: 75px;
  padding-bottom: 75px;
}

// Marca
.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #ffffff;
  text-decoration: none;

  > .q-icon {
    color: #d92d20;
  }

  div {
    display: flex;
    flex-direction: column;
  }

  strong {
    font-size: 17px;
    font-weight: 900;
    letter-spacing: 1px;
  }

  span {
    margin-top: 3px;
    color: #9ca3af;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 3px;
  }
}

.footer-brand {
  > p {
    max-width: 340px;
    margin: 24px 0;
    color: #9ca3af;
    font-size: 14px;
    line-height: 1.8;
  }
}

.footer-whatsapp {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 12px 17px;
  border-radius: 6px;
  background: #d92d20;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.3s ease;

  &:hover {
    background: #b91c1c;
  }
}

// Títulos
.footer-links,
.footer-schedule {
  h3 {
    margin: 0 0 25px;
    color: #ffffff;
    font-size: 17px;
    font-weight: 800;
  }
}

// Enlaces
.footer-links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;

  a {
    color: #9ca3af;
    font-size: 14px;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #f04438;
    }
  }
}

// Horarios
.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.schedule-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  font-size: 13px;

  span {
    color: #9ca3af;
  }

  strong {
    color: #ffffff;
    font-weight: 600;
    text-align: right;
  }

  .closed {
    color: #f87171;
  }
}

// Parte inferior
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-bottom-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 22px;
  padding-bottom: 22px;

  p,
  span {
    margin: 0;
    color: #9ca3af;
    font-size: 12px;
  }
}

// Responsive
@media (max-width: 1024px) {
  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 45px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .footer-main {
    grid-template-columns: 1fr;
    gap: 40px;
    padding-top: 55px;
    padding-bottom: 55px;
  }

  .footer-brand {
    grid-column: auto;
  }

  .schedule-item {
    font-size: 12px;
  }

  .footer-bottom-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
