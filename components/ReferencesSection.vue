<script setup lang="ts">
const references = [
  {
    location: "Westerkappeln",
    type: "Badmodernisierung",
    title: "Badmodernisierung in Westerkappeln",
    image: "/images/ref-bad-westerkappeln.jpg",
    alt: "Renoviertes helles Familienbad nach der Modernisierung",
    text: "Älteres Familienbad wurde in ein modernes Tageslichtbad umgebaut.",
    result: "Mehr Komfort und deutlich bessere Raumnutzung."
  },
  {
    location: "Lotte",
    type: "Heizungswechsel",
    title: "Heizungswechsel in Lotte",
    image: "/images/ref-heating-lotte.jpg",
    alt: "Moderne Heizungsanlage im Technikraum nach dem Heizungswechsel",
    text: "Austausch einer Altanlage gegen eine effiziente Lösung mit optimierter Wärmeverteilung.",
    result: "Niedrigere Kosten und gleichmäßige Wärme im Haus."
  },
  {
    location: "Osnabrück",
    type: "Sanitärinstallation",
    title: "Sanitärinstallation in Osnabrück",
    image: "/images/ref-installation-osnabrueck.jpg",
    alt: "Saubere Sanitärinstallation mit Anschlüssen im Neubau",
    text: "Komplette Sanitärinstallation im Neubau inklusive Küche, Bädern und Hauswirtschaftsraum.",
    result: "Alle Anschlüsse termingerecht umgesetzt und sauber dokumentiert."
  }
]
</script>

<template>
  <section id="references" class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
    <p class="section-kicker">Referenzen</p>
    <h2 class="section-title">Beispielprojekte aus der Region</h2>
    <div class="mt-8 grid gap-6 md:grid-cols-3">
      <article
        v-for="reference in references"
        :key="reference.title"
        class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm"
      >
        <img
          :src="reference.image"
          :alt="reference.alt"
          class="aspect-[4/3] w-full object-cover"
          loading="lazy"
        />
        <div class="flex min-h-52 flex-col p-5">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-sky-700">{{ reference.location }}</p>
          <h3 class="mt-2 text-lg font-semibold text-slate-900">{{ reference.title }}</h3>
          <p class="mt-2 text-sm font-medium text-slate-500">{{ reference.type }}</p>
          <p class="mt-3 text-sm leading-relaxed text-slate-700">{{ reference.text }}</p>
          <p class="mt-4 border-t border-slate-200 pt-3 text-sm leading-relaxed text-slate-600">{{ reference.result }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
