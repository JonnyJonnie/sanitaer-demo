<script setup lang="ts">
const faqs = [
  {
    question: "Mit welchen Kosten muss ich rechnen?",
    answer: "Das hängt vom Umfang ab. Nach dem Vor-Ort-Termin erhalten Sie ein transparentes, nachvollziehbares Angebot."
  },
  {
    question: "Wie lange dauert eine Badsanierung?",
    answer: "Je nach Größe und Aufwand meist zwischen ein und drei Wochen. Den genauen Zeitplan besprechen wir vorab."
  },
  {
    question: "Bieten Sie auch Heizungswartungen an?",
    answer: "Ja, wir führen regelmäßige Wartungen durch und prüfen Ihre Anlage auf Sicherheit und Effizienz."
  },
  {
    question: "Helfen Sie bei Notfällen wie Rohrbruch?",
    answer: "Ja, im Notfall reagieren wir schnell und kümmern uns um eine sichere Erstversorgung und Reparatur."
  },
  {
    question: "In welchem Gebiet sind Sie unterwegs?",
    answer: "Wir arbeiten in Westerkappeln, Osnabrück, Lotte, Mettingen und in der Umgebung."
  }
]
</script>

<template>
  <section id="faq" class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
    <p class="section-kicker">FAQ</p>
    <h2 class="section-title">Häufige Fragen rund um unsere Leistungen</h2>
    <div class="mt-8 space-y-4">
      <details
        v-for="faq in faqs"
        :key="faq.question"
        class="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition open:border-sky-200 open:bg-white"
      >
        <summary class="flex cursor-pointer list-none items-start justify-between gap-4 marker:content-none">
          <span class="text-lg font-semibold leading-snug text-slate-900 sm:text-xl">{{ faq.question }}</span>
          <span class="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition group-open:rotate-45 group-open:border-sky-300 group-open:text-sky-700">
            +
          </span>
        </summary>
        <p class="mt-4 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          {{ faq.answer }}
        </p>
      </details>
    </div>
  </section>
</template>
