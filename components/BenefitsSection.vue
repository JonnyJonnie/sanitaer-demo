<script setup lang="ts">
const benefits = [
  {
    title: "Persönliche Beratung vor Ort",
    text: "Wir nehmen uns Zeit für Ihre Anforderungen und erklären Lösungen verständlich."
  },
  {
    title: "Saubere und termintreue Ausführung",
    text: "Unser Team arbeitet strukturiert, schützt bestehende Bereiche und hält Zusagen ein."
  },
  {
    title: "Transparente Angebote",
    text: "Sie erhalten klar aufgeschlüsselte Leistungen ohne versteckte Positionen."
  },
  {
    title: "Ansprechpartner aus der Region",
    text: "Kurze Wege, direkte Erreichbarkeit und schnelle Terminabstimmung vor Ort."
  }
]

const highlights = [
  "Meisterbetrieb aus Westerkappeln",
  "Feste Ansprechpartner",
  "Saubere Übergabe"
]
</script>

<template>
  <section id="benefits" class="rounded-3xl border border-slate-200 bg-sky-50/60 p-6 sm:p-8 lg:p-10">
    <p class="section-kicker">Warum wir</p>
    <h2 class="section-title">Gute Gründe für Müller Sanitärtechnik</h2>
    <div class="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[0.9fr_1.1fr]">
      <aside
        class="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-900 via-sky-800 to-slate-900 p-6 text-white shadow-sm sm:p-7"
      >
        <div
          class="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-sky-400/20 blur-2xl"
          aria-hidden="true"
        />
        <div
          class="pointer-events-none absolute -bottom-10 -left-6 h-36 w-36 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />
        <div class="relative">
          <p class="text-sm font-semibold uppercase tracking-[0.14em] text-sky-200">Ihr Vorteil</p>
          <h3 class="mt-4 text-3xl font-bold leading-tight">Verlässliche Arbeit aus einer Hand</h3>
          <p class="mt-4 text-sky-100/90">
            Von der ersten Besichtigung bis zur sauberen Übergabe begleiten wir Ihr Projekt mit festen Ansprechpartnern.
          </p>
          <ul class="mt-6 space-y-3 border-t border-white/15 pt-5">
            <li
              v-for="item in highlights"
              :key="item"
              class="flex items-center gap-2.5 text-sm text-sky-50"
            >
              <span
                class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white"
                aria-hidden="true"
              >
                ✓
              </span>
              {{ item }}
            </li>
          </ul>
        </div>
      </aside>

      <div class="grid gap-4 sm:grid-cols-2">
        <article
          v-for="benefit in benefits"
          :key="benefit.title"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-700">✓</span>
          <h3 class="mt-3 text-lg font-semibold text-slate-900">{{ benefit.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-700">{{ benefit.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
