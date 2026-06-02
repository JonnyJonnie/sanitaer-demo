<script setup lang="ts">
const steps = [
  { nr: "01", title: "Anfrage", text: "Sie schildern Ihr Vorhaben oder den Defekt telefonisch oder per Kontaktformular." },
  { nr: "02", title: "Vor-Ort-Termin", text: "Wir besichtigen die Situation und beraten Sie persönlich zu den Optionen." },
  { nr: "03", title: "Angebot", text: "Sie erhalten ein transparentes Angebot mit klaren Leistungen und Kosten." },
  { nr: "04", title: "Umsetzung", text: "Fachgerechte Ausführung durch unser Team – sauber, termintreu und verlässlich." }
]
</script>

<template>
  <section id="process" class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
    <p class="section-kicker">Ablauf</p>
    <h2 class="section-title">So läuft Ihr Projekt mit uns ab</h2>

    <div class="mt-8 space-y-4 md:hidden">
      <article
        v-for="step in steps"
        :key="step.nr"
        class="relative rounded-2xl border border-slate-200 bg-slate-50 p-5"
      >
        <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-700 text-base font-bold text-white">
          {{ step.nr }}
        </span>
        <h3 class="mt-4 text-xl font-semibold text-slate-900">{{ step.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-slate-700">{{ step.text }}</p>
      </article>
    </div>

    <ol class="relative mt-10 hidden grid-cols-4 gap-5 md:grid">
      <span class="absolute left-0 right-0 top-5 h-px bg-slate-200" />
      <li v-for="step in steps" :key="`desktop-${step.nr}`" class="relative min-h-64 rounded-2xl border border-slate-200 bg-white p-5 pt-8 shadow-sm">
        <span
          class="absolute left-5 top-0 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-700 text-sm font-bold text-white"
        >
          {{ step.nr }}
        </span>
        <h3 class="text-lg font-semibold text-slate-900">{{ step.title }}</h3>
        <p class="mt-3 text-sm leading-relaxed text-slate-700">{{ step.text }}</p>
      </li>
    </ol>
  </section>
</template>
