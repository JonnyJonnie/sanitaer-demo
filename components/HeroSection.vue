<template>
  <section id="hero" class="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl">
    <div class="grid items-stretch lg:grid-cols-[45fr_55fr]">
      <div class="relative px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <div class="absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-sky-700 to-sky-500" aria-hidden="true" />

        <div
          class="flex flex-col gap-2.5 border-b border-slate-200 pb-3.5 pl-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
        >
          <span class="text-xs font-semibold leading-none tracking-wide text-slate-800 sm:text-sm">
            Müller Sanitärtechnik
          </span>
          <div
            class="flex flex-col gap-1.5 text-xs leading-none sm:flex-row sm:items-center sm:justify-end sm:gap-2.5 sm:text-sm"
          >
            <span class="text-slate-600">Mo–Fr 7:30–17:00</span>
            <span class="hidden text-slate-300 sm:inline" aria-hidden="true">·</span>
            <a
              href="tel:05404123456"
              class="w-fit font-bold tabular-nums text-sky-900 transition hover:text-sky-800"
            >
              05404 123456
            </a>
          </div>
        </div>

        <header class="mt-6 max-w-xl pl-3">
          <h1 class="text-3xl font-bold leading-[1.2] text-slate-900 sm:text-4xl sm:leading-tight lg:text-[2.375rem] lg:leading-[1.1]">
            Badsanierung &amp; Heizung in Westerkappeln
          </h1>
          <p class="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
            Ob neues Bad, Heizungswartung oder schnelle Reparatur: Wir beraten persönlich, arbeiten sauber und sind in
            Westerkappeln, Osnabrück und Umgebung schnell erreichbar.
          </p>
          <p class="mt-2.5 text-sm text-slate-500">
            Für private Haushalte, Vermieter und kleine Betriebe.
          </p>

          <nav class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#contact"
              class="inline-flex min-h-12 items-center justify-center rounded-xl bg-sky-800 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-sky-700"
            >
              Angebot anfragen
            </a>
            <a
              href="tel:05404123456"
              class="inline-flex min-h-12 items-center justify-center rounded-xl border border-sky-300 bg-sky-50 px-7 py-3.5 text-base font-semibold text-sky-900 shadow-sm transition hover:bg-sky-100"
            >
              Jetzt anrufen: 05404 123456
            </a>
          </nav>

          <ul class="mt-5 grid grid-cols-1 gap-y-2 sm:mt-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2">
            <li
              v-for="item in ['Vor-Ort-Beratung', 'Meisterbetrieb', 'Schnelle Termine', 'Saubere Ausführung']"
              :key="item"
              class="flex items-center gap-2 text-sm leading-snug text-slate-700"
            >
              <span
                class="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-100 text-[10px] font-bold text-sky-700"
                aria-hidden="true"
              >
                ✓
              </span>
              {{ item }}
            </li>
          </ul>
        </header>
      </div>

      <aside class="relative min-h-72 overflow-hidden sm:min-h-80 lg:min-h-[32rem]">
        <img
          src="/images/hero-bathroom.jpg"
          alt="Helles modernes Badezimmer nach einer hochwertigen Sanierung"
          class="h-full w-full object-cover"
        />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
        <span
          class="absolute left-4 top-4 rounded-full border border-white/40 bg-slate-900/55 px-3 py-1.5 text-xs font-medium text-white/95 backdrop-blur-sm sm:text-sm"
        >
          Vor-Ort-Beratung in der Region
        </span>
      </aside>
    </div>
  </section>
</template>
