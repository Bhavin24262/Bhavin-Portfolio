<script setup lang="ts">
import { CheckCircle2, MapPin, Wrench } from 'lucide-vue-next';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { profile, responsibilities } from '@/data/portfolio';
</script>

<template>
  <section id="about" class="section-shell" data-reveal>
    <SectionHeader
      eyebrow="About Me"
      title="A site-ready engineer with mechanical depth and operations discipline."
      :copy="profile.objective"
    />
    <div class="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <div class="technical-card p-6">
        <div class="mb-5 grid h-12 w-12 place-items-center rounded-md bg-accent/10 text-accent">
          <Wrench class="h-6 w-6" />
        </div>
        <p class="text-lg leading-8 text-muted-foreground">
          Bhavin combines MEP execution exposure at Larsen and Toubro (ECC) with diploma-level mechanical engineering training, AutoCAD, SolidWorks, and project work in semi-hydraulic and RC aircraft builds.
        </p>
        <div class="mt-6 flex items-center gap-3 text-sm font-medium text-muted-foreground">
          <MapPin class="h-4 w-4 text-accent" />
          {{ profile.location }}
        </div>
      </div>
      <div class="technical-card p-6">
        <h3 class="font-display text-xl font-bold">Resume-backed responsibilities</h3>
        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <div v-for="item in responsibilities" :key="item" class="flex gap-3 rounded-md bg-muted/60 p-3">
            <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span class="text-sm leading-6 text-muted-foreground">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
