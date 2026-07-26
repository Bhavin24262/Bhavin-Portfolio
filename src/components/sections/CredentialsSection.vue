<script setup lang="ts">
import { Award, Medal } from 'lucide-vue-next';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { achievements, certifications } from '@/data/portfolio';
</script>

<template>
  <section id="credentials" class="section-shell" data-reveal>
    <SectionHeader
      eyebrow="Credentials"
      title="Certifications, workshops, and achievements."
      copy="A concise record of formal certificates and extracurricular achievements included in the resume."
    />
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="technical-card p-6">
        <div class="mb-5 flex items-center gap-3">
          <Award class="h-6 w-6 text-accent" />
          <h3 class="font-display text-2xl font-bold">Certifications</h3>
        </div>
        <ul class="grid gap-3">
          <li v-for="item in certifications" :key="item" class="rounded-md bg-muted/60 p-4 text-sm text-muted-foreground">
            {{ item }}
          </li>
        </ul>
      </div>
      <div class="technical-card p-6">
        <div class="mb-5 flex items-center gap-3">
          <Medal class="h-6 w-6 text-orange-500" />
          <h3 class="font-display text-2xl font-bold">Achievements</h3>
        </div>
        <ul class="grid gap-3">
          <li v-for="item in achievements" :key="item" class="rounded-md bg-muted/60 p-4 text-sm text-muted-foreground">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
