<script setup lang="ts">
import { Plane, PlaneTakeoff, RotateCcw, Truck } from 'lucide-vue-next';
import Badge from '@/components/ui/Badge.vue';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { projects } from '@/data/portfolio';

const icons = [Truck, PlaneTakeoff, Plane];
</script>

<template>
  <section id="projects" class="bg-muted/35">
    <div class="section-shell" data-reveal>
      <SectionHeader
        eyebrow="Projects"
        title="Hands-on engineering projects with fabrication focus."
        copy="The project cards preserve the resume project names and dates while presenting them in an interactive portfolio format."
      />
      <div class="grid gap-5 md:grid-cols-3">
        <article
          v-for="(project, index) in projects"
          :key="project.title"
          class="technical-card group relative overflow-hidden p-6"
          tabindex="0"
        >
          <div class="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          <div class="mb-8 flex items-center justify-between">
            <div class="grid h-12 w-12 place-items-center rounded-md bg-accent/10 text-accent transition group-hover:rotate-6">
              <component :is="icons[index]" class="h-6 w-6" />
            </div>
            <span class="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{{ project.date }}</span>
          </div>
          <h3 class="font-display text-xl font-bold">{{ project.title }}</h3>
          <p class="mt-4 text-sm leading-7 text-muted-foreground">{{ project.description }}</p>
          <div class="mt-6 flex flex-wrap gap-2">
            <Badge v-for="tag in project.tags" :key="tag">{{ tag }}</Badge>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
