<script setup lang="ts">
import { profile } from '@/data/portfolio';
</script>

<template>
  <footer class="border-t border-border bg-card/50">
    <div class="container flex flex-col gap-3 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
      <p>© {{ new Date().getFullYear() }} {{ profile.name }}. Mechanical engineering portfolio.</p>
      <p>Built with Vue 3, TypeScript, Tailwind CSS, and GSAP.</p>
    </div>
  </footer>
</template>
