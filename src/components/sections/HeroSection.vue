<script setup lang="ts">
import { ArrowRight, Download, Mail, MoveRight } from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
import { highlights, profile } from '@/data/portfolio';
</script>

<template>
  <section id="hero" class="relative min-h-[calc(100vh-4rem)] overflow-hidden">
    <div class="blueprint-grid absolute inset-0 opacity-70"></div>
    <div class="absolute right-8 top-24 hidden h-40 w-40 animate-gear-slow rounded-full border-[18px] border-dashed border-cyan-400/20 lg:block"></div>
    <div class="absolute bottom-20 left-8 hidden h-28 w-28 animate-gear-reverse rounded-full border-[14px] border-dashed border-orange-400/20 lg:block"></div>
    <div class="container relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.04fr_0.96fr]">
      <div class="max-w-3xl">
        <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
          <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
          Available for engineering impact
        </div>
        <h1 class="font-display text-5xl font-extrabold tracking-normal sm:text-6xl lg:text-7xl">
          {{ profile.name }}
        </h1>
        <p class="mt-4 text-xl font-semibold text-accent md:text-2xl">{{ profile.designation }}</p>
        <p class="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          {{ profile.intro }}
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button :href="profile.resume" download size="lg">
            <Download class="h-4 w-4" />
            Download Resume
          </Button>
          <Button href="#contact" variant="secondary" size="lg">
            <Mail class="h-4 w-4" />
            Contact
          </Button>
          <Button href="#projects" variant="ghost" size="lg">
            Projects
            <ArrowRight class="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-md lg:max-w-lg" data-reveal>
        <div class="absolute -inset-5 rounded-full border border-accent/20"></div>
        <div class="absolute -right-4 top-10 h-20 w-20 animate-gear-reverse rounded-full border-[9px] border-dashed border-accent/50"></div>
        <div class="technical-card relative overflow-hidden p-3">
          <img
            :src="profile.photo"
            :alt="`${profile.name} profile photo`"
            class="aspect-[4/5] w-full rounded-md object-cover object-center"
            fetchpriority="high"
          />
          <div class="absolute bottom-6 left-6 right-6 rounded-md border border-white/20 bg-slate-950/70 p-4 text-white backdrop-blur">
            <p class="text-sm font-semibold">Precision-led engineering execution</p>
            <div class="mt-3 h-1 overflow-hidden rounded-full bg-white/20">
              <div class="scan-line h-full w-2/3 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4" data-reveal>
        <div v-for="item in highlights" :key="item.label" class="technical-card p-5">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{{ item.label }}</p>
          <p class="mt-2 flex items-center gap-2 font-display text-lg font-bold">
            {{ item.value }}
            <MoveRight class="h-4 w-4 text-accent" />
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
