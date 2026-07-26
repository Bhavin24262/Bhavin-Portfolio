<script setup lang="ts">
import { Cpu, Layers3 } from 'lucide-vue-next';
import Badge from '@/components/ui/Badge.vue';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { skillGroups } from '@/data/portfolio';
</script>

<template>
  <section id="skills" class="bg-muted/35">
    <div class="section-shell" data-reveal>
      <SectionHeader
        eyebrow="Skills"
        title="Mechanical execution, CAD modeling, and operations skills."
        copy="Skills are grouped from the resume into practical engineering and delivery categories."
      />
      <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="group in skillGroups" :key="group.title" class="technical-card p-6">
          <div class="mb-5 flex items-center justify-between">
            <h3 class="font-display text-xl font-bold">{{ group.title }}</h3>
            <div class="grid h-10 w-10 place-items-center rounded-md bg-accent/10 text-accent">
              <Cpu v-if="group.title.includes('Technical')" class="h-5 w-5" />
              <Layers3 v-else class="h-5 w-5" />
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <Badge v-for="skill in group.skills" :key="skill">{{ skill }}</Badge>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
