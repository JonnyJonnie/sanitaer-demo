<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue"

const avatars = [
  {
    id: "1",
    src: "/images/avatars/customer-1.jpg",
    alt: "Porträt eines zufriedenen Kunden",
    initials: "MH",
    gradient: "from-sky-600 to-sky-800"
  },
  {
    id: "2",
    src: "/images/avatars/customer-2.jpg",
    alt: "Porträt einer zufriedenen Kundin",
    initials: "SK",
    gradient: "from-slate-600 to-slate-800"
  },
  {
    id: "3",
    src: "/images/avatars/customer-3.jpg",
    alt: "Porträt eines zufriedenen Kunden",
    initials: "TR",
    gradient: "from-amber-500 to-amber-700"
  }
]

const failedAvatars = ref<string[]>([])

function onAvatarError(id: string) {
  if (!failedAvatars.value.includes(id)) {
    failedAvatars.value = [...failedAvatars.value, id]
  }
}

const stats = [
  {
    target: 15,
    suffix: "+",
    title: "Jahre Erfahrung",
    subtitle: "in der Region",
    animate: true
  },
  {
    target: 24,
    suffix: "h",
    title: "Rückmeldung",
    subtitle: "bei dringenden Anfragen",
    animate: true
  },
  {
    target: 100,
    suffix: "%",
    title: "persönlich",
    subtitle: "Beratung vor Ort",
    animate: true
  },
  {
    type: "rating" as const,
    animate: false
  }
]

const sectionRef = ref<HTMLElement | null>(null)
const displayValues = ref(stats.filter((s) => s.animate).map(() => 0))
const hasAnimated = ref(false)

let observer: IntersectionObserver | null = null

const animatedStats = stats.filter((s) => s.animate)

function easeOutCubic(progress: number) {
  return 1 - (1 - progress) ** 3
}

function animateCountUp() {
  if (hasAnimated.value) return
  hasAnimated.value = true

  const duration = 2000
  const start = performance.now()

  function tick(now: number) {
    const progress = Math.min((now - start) / duration, 1)
    const eased = easeOutCubic(progress)

    displayValues.value = animatedStats.map((stat) => Math.round(stat.target * eased))

    if (progress < 1) {
      requestAnimationFrame(tick)
    } else {
      displayValues.value = animatedStats.map((stat) => stat.target)
    }
  }

  requestAnimationFrame(tick)
}

function animatedIndex(statIndex: number) {
  return stats.slice(0, statIndex).filter((s) => s.animate).length
}

function isRating(stat: (typeof stats)[number]): stat is { type: "rating"; animate: false } {
  return "type" in stat && stat.type === "rating"
}

onMounted(() => {
  const section = sectionRef.value
  if (!section) return

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (prefersReducedMotion) {
    displayValues.value = animatedStats.map((stat) => stat.target)
    hasAnimated.value = true
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        animateCountUp()
        observer?.disconnect()
      }
    },
    { threshold: 0.25, rootMargin: "0px 0px -40px 0px" }
  )

  observer.observe(section)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <section
    ref="sectionRef"
    aria-label="Vertrauensmerkmale"
    class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
  >
    <ul class="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
      <li
        v-for="(stat, index) in stats"
        :key="isRating(stat) ? 'rating' : stat.title"
        class="flex flex-col items-center justify-center px-5 py-5 text-center sm:px-6 sm:py-6"
        :class="isRating(stat) ? 'bg-gradient-to-br from-amber-50/70 via-white to-sky-50/50' : ''"
      >
        <template v-if="stat.animate">
          <p class="flex items-start justify-center gap-0.5 tabular-nums">
            <span class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {{ displayValues[animatedIndex(index)] }}
            </span>
            <span class="mt-0.5 text-lg font-bold text-sky-700 sm:text-xl">{{ stat.suffix }}</span>
          </p>
          <p class="mt-2 text-sm font-semibold text-slate-800 sm:text-base">
            {{ stat.title }}
          </p>
          <p class="mt-1 text-xs font-medium leading-snug text-slate-500 sm:text-sm">
            {{ stat.subtitle }}
          </p>
        </template>

        <template v-else-if="isRating(stat)">
          <div class="flex w-full max-w-[15rem] items-center gap-3 sm:max-w-none sm:gap-3.5">
            <div class="flex shrink-0 -space-x-2.5">
              <div
                v-for="(avatar, avatarIndex) in avatars"
                :key="avatar.id"
                class="relative h-9 w-9 overflow-hidden rounded-full border-2 border-white bg-slate-200 shadow-sm ring-1 ring-slate-200/80 sm:h-10 sm:w-10"
                :style="{ zIndex: 3 - avatarIndex }"
              >
                <span
                  v-if="failedAvatars.includes(avatar.id)"
                  class="flex h-full w-full items-center justify-center bg-gradient-to-br text-[10px] font-semibold text-white sm:text-xs"
                  :class="avatar.gradient"
                >
                  {{ avatar.initials }}
                </span>
                <img
                  v-else
                  :src="avatar.src"
                  :alt="avatar.alt"
                  class="h-full w-full object-cover"
                  loading="lazy"
                  @error="onAvatarError(avatar.id)"
                />
              </div>
            </div>

            <div class="min-w-0 text-left">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p class="flex items-baseline gap-1 tabular-nums">
                  <span class="text-3xl font-bold leading-none tracking-tight text-slate-900 sm:text-4xl">4,9</span>
                  <span class="text-sm font-medium text-slate-500">/5</span>
                </p>
                <div class="flex gap-0.5 text-amber-400" role="img" aria-label="5 von 5 Sternen">
                  <svg
                    v-for="star in 5"
                    :key="star"
                    class="h-4 w-4 fill-current sm:h-[1.125rem] sm:w-[1.125rem]"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
              </div>
              <p class="mt-2 text-xs font-semibold leading-snug text-slate-800 sm:text-sm">
                Kundenzufriedenheit aus der Region
              </p>
              <p class="mt-0.5 text-[11px] leading-snug text-slate-500 sm:text-xs">
                Beispielbewertung aus Kundenfeedback
              </p>
            </div>
          </div>
        </template>
      </li>
    </ul>
  </section>
</template>
