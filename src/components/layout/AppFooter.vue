<script setup lang="ts">
import { profile } from "@/data/portfolio";
</script>

<template>
  <footer class="border-t border-border bg-card/50">
    <div
      class="container flex flex-col gap-3 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between"
    >
      <p>
        © {{ profile.name }}{{ new Date().getFullYear() }}. A Mechanical
        Engineer's Portfolio..
      </p>
    </div>
  </footer>
</template>
