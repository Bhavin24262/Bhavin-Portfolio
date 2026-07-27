<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    href?: string;
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    download?: boolean;
    type?: 'button' | 'submit';
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
  },
);

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  props.size === 'sm' && 'h-9 px-3 text-sm',
  props.size === 'md' && 'h-11 px-5 text-sm',
  props.size === 'lg' && 'h-12 px-6 text-base',
  props.variant === 'primary' && 'bg-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-primary/90',
  props.variant === 'secondary' && 'border border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-accent/50 hover:bg-muted',
  props.variant === 'ghost' && 'text-foreground hover:bg-muted',
]);
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :download="download ? '' : undefined"
    :class="classes"
  >
    <slot />
  </a>
  <button v-else :type="type" :class="classes">
    <slot />
  </button>
</template>
