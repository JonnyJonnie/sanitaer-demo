<script setup lang="ts">
const services = [
  {
    title: "Badsanierung",
    image: "/images/service-badsanierung.jpg",
    imagePosition: "object-center",
    alt: "Fertiger Waschtisch mit modernen Armaturen nach einer Badsanierung",
    text: "Komplette Badmodernisierung mit klarer Planung, abgestimmten Materialien und sauberer Übergabe.",
    detail: "Von der Entkernung bis zur Endmontage koordinieren wir alle Gewerke und halten den Zeitplan im Blick."
  },
  {
    title: "Heizungsmodernisierung",
    image: "/images/service-heating.jpg",
    imagePosition: "object-center",
    alt: "Techniker wartet eine Heizungsanlage mit digitaler Anzeige",
    text: "Austausch und Optimierung bestehender Heizsysteme für weniger Verbrauch und stabile Wärme.",
    detail: "Wir prüfen die Bestandsanlage vor Ort und empfehlen eine Lösung, die zu Gebäude und Nutzung passt."
  },
  {
    title: "Sanitärinstallation",
    image: "/images/service-installation.jpg",
    imagePosition: "object-center",
    alt: "Montage von Sanitäranschlüssen und Armatur am Waschbecken",
    text: "Neuinstallation und Erweiterung von Sanitäranlagen im Neubau, Umbau und Bestand.",
    detail: "Leitungen, Anschlüsse und Armaturen setzen wir normgerecht um – abgestimmt mit Fliesenleger und Elektriker."
  },
  {
    title: "Wartung & Reparatur",
    image: "/images/service-maintenance.jpg",
    imagePosition: "object-center",
    alt: "Reparatur an Rohrleitungen und Armaturen mit Werkzeug",
    text: "Regelmäßige Wartung und schnelle Störungsbehebung an Heizung, Wasser und Entwässerung.",
    detail: "So vermeiden Sie teure Folgeschäden und behalten Anlagen zuverlässig im Betrieb."
  },
  {
    title: "Rohrbruch & Notfallhilfe",
    image: "/images/service-emergency.jpg",
    imagePosition: "object-center",
    alt: "Wasserschaden durch Leck an einer Rohrleitung im Bad",
    text: "Bei Wasserschaden oder Rohrbruch sichern wir die Situation und starten die Reparatur zügig.",
    detail: "Wir helfen strukturiert: Schaden begrenzen, Ursache finden, dauerhaft und sauber instand setzen."
  },
  {
    title: "Kundendienst",
    image: "/images/service-kundendienst.jpg",
    imagePosition: "object-center",
    alt: "Persönliche Beratung durch den Handwerker beim Kunden vor Ort",
    text: "Persönlicher Service nach dem Projekt – für Rückfragen, Nachjustierungen und laufende Betreuung.",
    detail: "Sie sprechen direkt mit Ihrem Ansprechpartner aus Westerkappeln, nicht mit einem anonymen Callcenter."
  }
]
</script>

<template>
  <section id="services">
    <p class="section-kicker">Leistungsbereiche</p>
    <h2 class="section-title">Sanitär- und Heizungsleistungen aus einer Hand</h2>
    <p class="section-lead">
      Konkrete Lösungen für Bad, Heizung und Installation – geplant, umgesetzt und betreut von einem regionalen
      Meisterbetrieb.
    </p>

    <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="service in services"
        :key="service.title"
        class="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <div class="relative aspect-[4/3] shrink-0 overflow-hidden border-b border-slate-200 bg-slate-100">
          <img
            :src="service.image"
            :alt="service.alt"
            class="h-full w-full object-cover"
            :class="service.imagePosition"
            loading="lazy"
          />
        </div>

        <div class="flex flex-1 flex-col p-6">
          <h3 class="text-xl font-semibold leading-snug text-slate-900">{{ service.title }}</h3>
          <p class="mt-3 flex-1 text-[15px] leading-relaxed text-slate-700">{{ service.text }}</p>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ service.detail }}</p>
          <a
            href="#contact"
            class="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-sky-800 transition hover:text-sky-900"
          >
            Mehr erfahren
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    </div>
  </section>
</template>
