<template>
  <section id="contact" class="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
    <div class="border-b border-slate-200 bg-white px-6 py-5 sm:px-8 lg:px-10">
      <p class="section-kicker">Kontakt</p>
      <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[3.25rem]">Wir sind fuer Sie erreichbar</h2>
    </div>

    <div class="px-6 py-6 sm:px-8 lg:px-10 lg:py-8">
      <p class="max-w-2xl text-lg leading-relaxed text-slate-700">
      Sie planen eine Sanierung oder brauchen kurzfristige Hilfe? Wir sind gerne fuer Sie da.
      </p>

      <div class="mt-9 grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <address class="not-italic rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-stone-50 p-6 shadow-sm sm:p-7">
          <p class="text-sm font-semibold uppercase tracking-[0.12em] text-sky-700">Mueller Sanitaertechnik</p>
          <p class="mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">Schnellster Kontakt</p>
          <p class="mt-2">
            <a class="text-4xl font-bold leading-none text-sky-800 hover:text-sky-900 sm:text-5xl" href="tel:05404123456">05404 123456</a>
          </p>
          <p class="mt-3 inline-flex rounded-full border border-sky-200 bg-white px-3 py-1 text-sm font-medium text-slate-600">
            Mo-Fr 7:30-17:00 erreichbar
          </p>

          <p class="mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">E-Mail</p>
          <p class="mt-1 text-slate-700">
            <a class="font-semibold text-slate-900 hover:text-sky-700" href="mailto:info@mueller-sanitaer.de">
              info@mueller-sanitaer.de
            </a>
          </p>

          <p class="mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">Einsatzgebiet</p>
          <p class="mt-1 text-slate-600">Westerkappeln, Osnabrueck, Lotte, Mettingen und Umgebung.</p>
        </address>

        <form class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <p class="text-xl font-semibold text-slate-900">Kontaktformular</p>
          <div class="mt-4 grid gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Name"
              class="rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            />
            <input
              type="email"
              placeholder="E-Mail"
              class="rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            />
            <input
              type="tel"
              placeholder="Telefon"
              class="rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 md:col-span-2"
            />
            <textarea
              rows="5"
              placeholder="Ihr Anliegen"
              class="rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 md:col-span-2"
            />
          </div>
          <button type="button" class="btn-primary mt-6 w-full sm:w-auto">Angebot anfragen</button>
        </form>
      </div>
    </div>
  </section>
</template>
