<script setup lang="ts">
import { computed, ref } from 'vue';

type Gear = {
  id: number;
  teeth: number;
  angle: number;
  target: number;
  direction: 'clockwise' | 'counter';
};

const initialGears: Gear[] = [
  { id: 1, teeth: 12, angle: 0, target: 90, direction: 'clockwise' },
  { id: 2, teeth: 14, angle: 180, target: 270, direction: 'counter' },
  { id: 3, teeth: 10, angle: 90, target: 180, direction: 'clockwise' },
  { id: 4, teeth: 16, angle: 270, target: 0, direction: 'counter' },
];

const gears = ref<Gear[]>(initialGears.map((gear) => ({ ...gear })));
const moves = ref(0);

const isSolved = computed(() => gears.value.every((gear) => gear.angle === gear.target));
const score = computed(() => Math.max(100 - moves.value * 5, 10));

const rotateGear = (id: number) => {
  gears.value = gears.value.map((gear) =>
    gear.id === id ? { ...gear, angle: (gear.angle + 90) % 360 } : gear,
  );
  moves.value += 1;
};

const reset = () => {
  gears.value = initialGears.map((gear) => ({ ...gear }));
  moves.value = 0;
};

const toothStyle = (index: number, total: number) => ({
  transform: `rotate(${(360 / total) * index}deg) translateY(-45px)`,
});
</script>

<template>
  <div class="technical-card overflow-hidden mx-auto max-w-6xl">
    <div class="grid gap-6 p-5 lg:grid-cols-[1fr_320px] lg:p-8 lg:items-start">
      <div class="relative mx-auto flex min-h-[360px] w-full max-w-[640px] items-center justify-center rounded-lg border border-border bg-background/70 p-4 sm:min-h-[440px]">
        <svg class="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 800 460" aria-hidden="true">
          <path d="M90 230 H710" stroke="currentColor" stroke-width="1" stroke-dasharray="10 12" class="text-accent/50" />
          <path d="M90 230 C220 90 330 90 405 230 S600 370 710 230" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="900" stroke-dashoffset="900" class="animate-dash text-orange-400/60" />
        </svg>
        <div class="relative grid w-full max-w-[520px] grid-cols-2 gap-6 place-items-center content-center justify-center">
            <button
              v-for="gear in gears"
              :key="gear.id"
              class="group relative grid aspect-square h-28 w-28 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-32 sm:w-32 md:h-36 md:w-36"
              :aria-label="`Rotate gear ${gear.id}`"
              @click="rotateGear(gear.id)"
              @keydown.enter.prevent="rotateGear(gear.id)"
            >
              <span
                class="absolute h-24 w-24 rounded-full border-[14px] border-dashed transition duration-500 group-hover:scale-105"
                :class="gear.angle === gear.target ? 'border-emerald-400' : 'border-cyan-400/70'"
                :style="{ transform: `rotate(${gear.angle}deg)` }"
              ></span>
              <span
                v-for="n in gear.teeth"
                :key="n"
                class="absolute left-1/2 top-1/2 h-5 w-2 origin-[50%_45px] rounded-sm bg-primary/80"
                :style="toothStyle(n, gear.teeth)"
              ></span>
              <span class="relative grid h-12 w-12 place-items-center rounded-full border border-border bg-card font-display font-bold">
                {{ gear.target }}°
              </span>
            </button>
          </div>
        </div>

      <!-- Side panel removed to show only the gear puzzle -->
    </div>
  </div>
</template>
