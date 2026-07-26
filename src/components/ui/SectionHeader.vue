<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  copy?: string;
}>();
</script>

<template>
  <div class="mb-10">
    <span class="section-eyebrow">{{ eyebrow }}</span>
    <h2 class="section-title">{{ title }}</h2>
    <p v-if="copy" class="section-copy">{{ copy }}</p>
  </div>
</template>
