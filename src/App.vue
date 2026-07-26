<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterView } from 'vue-router';
import AppHeader from '@/components/layout/AppHeader.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import ScrollControls from '@/components/layout/ScrollControls.vue';
import LoadingScreen from '@/components/layout/LoadingScreen.vue';
import { useThemeStore } from '@/stores/theme';

const loading = ref(true);
const theme = useThemeStore();

onMounted(() => {
  theme.applyTheme();
  window.setTimeout(() => {
    loading.value = false;
  }, 760);
});
</script>

<template>
  <LoadingScreen v-if="loading" />
  <div class="min-h-screen overflow-x-hidden">
    <AppHeader />
    <main>
      <RouterView />
    </main>
    <AppFooter />
    <ScrollControls />
  </div>
</template>
