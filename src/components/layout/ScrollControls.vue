<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next';
import { onMounted, onUnmounted, ref } from 'vue';

const progress = ref(0);
const visible = ref(false);

const update = () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = height > 0 ? (scrollTop / height) * 100 : 0;
  visible.value = scrollTop > 700;
};

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

onMounted(() => {
  update();
  window.addEventListener('scroll', update, { passive: true });
});

onUnmounted(() => window.removeEventListener('scroll', update));
</script>

<template>
  <div class="fixed left-0 top-0 z-50 h-1 bg-accent transition-all" :style="{ width: `${progress}%` }"></div>
  <button
    v-show="visible"
    aria-label="Scroll to top"
    class="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-md border border-border bg-card text-foreground shadow-soft transition hover:-translate-y-1 hover:border-accent/60"
    @click="toTop"
  >
    <ArrowUp class="h-5 w-5" />
  </button>
</template>
