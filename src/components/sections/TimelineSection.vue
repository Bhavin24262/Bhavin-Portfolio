<script setup lang="ts">
import Badge from '@/components/ui/Badge.vue';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { education, experience } from '@/data/portfolio';
</script>

<template>
  <section id="experience" class="section-shell" data-reveal>
    <SectionHeader
      eyebrow="Timeline"
      title="Experience and education with clear progression."
      copy="Professional roles, academic credentials, and technical training are preserved from the resume."
    />
    <div class="grid gap-8 lg:grid-cols-2">
      <div>
        <h3 class="mb-5 font-display text-2xl font-bold">Professional Experience</h3>
        <div class="relative border-l border-border pl-6">
          <article v-for="item in experience" :key="`${item.title}-${item.period}`" class="relative mb-6 technical-card p-5">
            <span class="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-accent ring-4 ring-background"></span>
            <p class="text-sm font-semibold text-accent">{{ item.period }}</p>
            <h4 class="mt-2 font-display text-lg font-bold">{{ item.title }}</h4>
            <p class="mt-1 text-sm font-semibold text-muted-foreground">{{ item.organization }}</p>
            <p v-if="item.detail" class="mt-3 text-sm leading-6 text-muted-foreground">{{ item.detail }}</p>
            <div v-if="item.tags" class="mt-4 flex flex-wrap gap-2">
              <Badge v-for="tag in item.tags" :key="tag">{{ tag }}</Badge>
            </div>
          </article>
        </div>
      </div>
      <div>
        <h3 class="mb-5 font-display text-2xl font-bold">Education & Training</h3>
        <div class="relative border-l border-border pl-6">
          <article v-for="item in education" :key="`${item.title}-${item.period}`" class="relative mb-6 technical-card p-5">
            <span class="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-orange-400 ring-4 ring-background"></span>
            <p class="text-sm font-semibold text-orange-500">{{ item.period }}</p>
            <h4 class="mt-2 font-display text-lg font-bold">{{ item.title }}</h4>
            <p class="mt-1 text-sm leading-6 text-muted-foreground">{{ item.organization }}</p>
            <p v-if="item.detail" class="mt-2 text-sm font-semibold">{{ item.detail }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
