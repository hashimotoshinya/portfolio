<script setup lang="ts">
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import CareerSection from '~/components/sections/CareerSection.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import SkillsSection from '~/components/sections/SkillsSection.vue'
import StrengthsSection from '~/components/sections/StrengthsSection.vue'
import WorksSection from '~/components/sections/WorksSection.vue'
</script>

<template>
  <div>
    <AppHeader />
    <main>
      <HeroSection />
      <AboutSection />
      <StrengthsSection />
      <SkillsSection />
      <WorksSection />
      <CareerSection />
    </main>
    <AppFooter />
  </div>
</template>
