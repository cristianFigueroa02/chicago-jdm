<template>
  <header class="navbar">
    <div class="container navbar__content">
      <!-- Logo -->
      <a
        href="#inicio"
        class="navbar__logo"
        @click.prevent="scrollToSection('inicio')"
      >
        <div class="navbar__logo-icon">
          <img :src="logo" alt="CHICAGO JDM" />
        </div>

        <div class="navbar__logo-text">
          <span>CHICAGO JDM</span>
        </div>
      </a>

      <nav class="navbar__links">
        <a
          v-for="link in navigation"
          :key="link.label"
          :href="link.path || `/#${link.id}`"
          class="navbar__link"
          @click.prevent="handleNavigation(link)"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Contact button -->
      <a
        href="https://wa.me/17282260256"
        target="_blank"
        rel="noopener noreferrer"
        class="navbar__contact"
      >
        <q-icon name="chat" size="19px" />
        <span>Contáctanos</span>
      </a>

      <!-- Mobile menu button -->
      <q-btn
        flat
        round
        dense
        :icon="menuOpen ? 'close' : 'menu'"
        class="navbar__menu-btn"
        :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'"
        @click="menuOpen = !menuOpen"
      />
    </div>

    <!-- Mobile navigation -->
    <q-slide-transition>
      <div v-if="menuOpen" class="navbar__mobile">
        <a
          v-for="link in navigation"
          :key="link.label"
          :href="link.path || `/#${link.id}`"
          @click.prevent="handleNavigation(link)"
        >
          {{ link.label }}
        </a>

        <a
          href="https://wa.me/17282260256"
          target="_blank"
          rel="noopener noreferrer"
          class="navbar__mobile-contact"
          @click="menuOpen = false"
        >
          <q-icon name="chat" />
          Contáctanos
        </a>
      </div>
    </q-slide-transition>
  </header>
</template>

<script setup>
import { ref, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";
import logo from "src/assets/images/navbar/WhatsApp Image 2026-12-15 at 6.04.34 PM.jpeg";

defineOptions({
  name: "AppNavbar",
});

const router = useRouter();
const route = useRoute();

const menuOpen = ref(false);

const navigation = [
  { label: "Inicio", id: "inicio" },
  { label: "Nosotros", id: "nosotros" },
  { label: "Productos", path: "/productos" },
  { label: "Reseñas", id: "resenas" },
  { label: "Rastrear pedido", id: "rastreo" },
  { label: "Contacto", id: "contacto" },
];

async function handleNavigation(link) {
  menuOpen.value = false;

  // Si tiene una ruta, navegamos a esa página.
  if (link.path) {
    await router.push(link.path);
    return;
  }

  // Si estamos en otra página, primero regresamos al inicio.
  if (route.path !== "/") {
    await router.push("/");
  }

  await nextTick();

  // Buscamos la sección correspondiente.
  scrollToSection(link.id);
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
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;

  &__content {
    min-height: 82px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
  }

  &__logo {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
    color: var(--color-dark);
  }

  &__logo-icon {
    width: 46px;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--color-primary);
    color: white;
    border-radius: 8px;
  }

  &__logo-text {
    display: flex;
    flex-direction: column;

    span {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 17px;
      letter-spacing: -0.5px;
    }

    small {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 2px;
      color: var(--color-gray);
    }
  }

  &__links {
    display: flex;
    align-items: center;
    gap: 30px;
  }

  &__link {
    font-size: 14px;
    font-weight: 600;
    color: var(--color-dark-secondary);
    transition: color 0.2s ease;

    &:hover,
    &.active {
      color: var(--color-primary);
    }
  }

  &__contact {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 13px 20px;
    background: var(--color-primary);
    color: white;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 700;
    transition: background 0.2s ease;

    &:hover {
      background: var(--color-primary-hover);
    }
  }

  &__menu-btn {
    display: none;
    color: var(--color-dark);
  }

  &__mobile {
    display: none;
  }

  @media (max-width: 900px) {
    &__links,
    &__contact {
      display: none;
    }

    &__menu-btn {
      display: flex;
    }

    &__mobile {
      display: flex;
      flex-direction: column;
      padding: 12px 24px 24px;
      border-top: 1px solid #e5e7eb;

      a {
        padding: 13px 0;
        color: var(--color-dark);
        font-weight: 600;
        border-bottom: 1px solid #f0f0f0;
      }

      .navbar__mobile-contact {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8px;
        margin-top: 16px;
        padding: 14px;
        color: white;
        background: var(--color-primary);
        border-radius: 6px;
      }
    }
  }

  @media (max-width: 480px) {
    &__content {
      min-height: 70px;
    }

    &__logo-text span {
      font-size: 15px;
    }
  }
}
.navbar__logo-icon {
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}
</style>
