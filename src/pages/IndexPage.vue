<template>
  <q-page class="landing-page">
    <HeroSection />
    <AboutSection />
    <ProductsSection />
    <BenefitsSection />
    <ReviewsSection />
    <TrackingSection />

    <AppFooter />
  </q-page>
</template>

<script setup>
import HeroSection from "components/landing/HeroSection.vue";
import AboutSection from "components/landing/AboutSection.vue";
import ProductsSection from "components/landing/ProductsSection.vue";
import BenefitsSection from "components/landing/BenefitsSection.vue";
import ReviewsSection from "components/landing/ReviewsSection.vue";
import TrackingSection from "components/landing/TrackingSection.vue";
import AppFooter from "components/layout/AppFooter.vue";

defineOptions({
  name: "IndexPage",
});
</script>

<style lang="scss" scoped>
.landing-page {
  width: 100%;
  overflow: hidden;
}
</style>
