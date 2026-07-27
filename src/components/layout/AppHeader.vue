<script setup lang="ts">
import { Menu, Moon, Sun, X } from 'lucide-vue-next';
import { onMounted, onUnmounted, ref } from 'vue';
import { useThemeStore } from '@/stores/theme';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const open = ref(false);
const active = ref('about');
const isVisible = ref(true);
const theme = useThemeStore();

let lastScrollY = 0;

const updateActive = () => {
  for (let index = navItems.length - 1; index >= 0; index -= 1) {
    const id = navItems[index].href.slice(1);
    const el = document.getElementById(id);

    if (el && el.getBoundingClientRect().top <= 120) {
      active.value = id;
      return;
    }
  }

  active.value = 'about';
};

const handleScroll = () => {
  const currentScrollY = Math.max(0, window.scrollY);

  updateActive();

  // Scroll down threshold to hide, scroll up to show
  if (currentScrollY <= 20) {
    isVisible.value = true;
  } else if (currentScrollY > lastScrollY + 5 && currentScrollY > 80) {
    if (!open.value) {
      isVisible.value = false;
    }
  } else if (currentScrollY < lastScrollY - 5) {
    isVisible.value = true;
  }

  lastScrollY = currentScrollY;
};

onMounted(() => {
  lastScrollY = Math.max(0, window.scrollY);
  updateActive();
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl transition-transform duration-300 ease-in-out"
    :class="{ '-translate-y-full': !isVisible, 'translate-y-0': isVisible }"
  >
    <div class="container flex h-16 items-center justify-between">
      <a href="#hero" class="font-display text-lg font-bold tracking-normal">Bhavin</a>
      <nav class="hidden items-center gap-1 md:flex" aria-label="Main navigation">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
          :class="{ 'bg-muted text-foreground': active === item.href.slice(1) }"
        >
          {{ item.label }}
        </a>
      </nav>
      <div class="flex items-center gap-2">
        <button
          class="grid h-10 w-10 place-items-center rounded-md border border-border bg-card transition hover:border-accent/60"
          :aria-label="theme.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="theme.toggleTheme"
        >
          <Sun v-if="theme.theme === 'dark'" class="h-4 w-4" />
          <Moon v-else class="h-4 w-4" />
        </button>
        <button
          class="grid h-10 w-10 place-items-center rounded-md border border-border bg-card md:hidden"
          aria-label="Open navigation"
          @click="open = !open"
        >
          <X v-if="open" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </div>
    <nav v-if="open" class="container grid gap-1 pb-4 md:hidden" aria-label="Mobile navigation">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        class="rounded-md px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        @click="open = false"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>
</template>
