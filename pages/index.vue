<template>
  <div class="relative overflow-hidden">
    <div class="pointer-events-none absolute left-1/2 top-12 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-100/70 blur-3xl" />
    <div class="pointer-events-none absolute -left-24 top-[42rem] h-72 w-72 rounded-full bg-amber-100/60 blur-3xl" />
    <main class="relative mx-auto max-w-7xl space-y-20 px-4 py-8 sm:space-y-24 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
      <div class="space-y-6">
        <HeroSection />
        <StatsBarSection />
      </div>
      <ServicesSection />
      <BenefitsSection />
      <ProcessSection />
      <ReferencesSection />
      <FaqSection />
      <ContactSection />
    </main>
  </div>
</template>
