<script setup lang="ts">
import { Mail, MapPin, Phone, Send } from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { contactLinks } from '@/data/portfolio';

const iconMap = {
  Email: Mail,
  Phone,
  Location: MapPin,
};
</script>

<template>
  <section id="contact" class="section-shell" data-reveal>
    <SectionHeader
      eyebrow="Contact"
      title="Connect for engineering, MEP, and project execution opportunities."
      copy="Contact details are taken directly from the resume. LinkedIn and GitHub are not shown because they were not present in the uploaded PDF."
    />
    <div class="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
      <div class="grid gap-4">
        <a
          v-for="item in contactLinks"
          :key="item.label"
          :href="item.href"
          class="technical-card flex items-center gap-4 p-5"
        >
          <span class="grid h-11 w-11 place-items-center rounded-md bg-accent/10 text-accent">
            <component :is="iconMap[item.label as keyof typeof iconMap]" class="h-5 w-5" />
          </span>
          <span>
            <span class="block text-sm font-semibold text-muted-foreground">{{ item.label }}</span>
            <span class="block break-all font-semibold">{{ item.value }}</span>
          </span>
        </a>
      </div>

      <form class="technical-card grid gap-4 p-6" action="mailto:bhavink1235@gmail.com" method="post" enctype="text/plain">
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="grid gap-2 text-sm font-semibold">
            Name
            <input class="h-11 rounded-md border border-border bg-background px-3 font-normal outline-none transition focus:border-accent" name="name" autocomplete="name" />
          </label>
          <label class="grid gap-2 text-sm font-semibold">
            Email
            <input class="h-11 rounded-md border border-border bg-background px-3 font-normal outline-none transition focus:border-accent" name="email" type="email" autocomplete="email" />
          </label>
        </div>
        <label class="grid gap-2 text-sm font-semibold">
          Message
          <textarea class="min-h-36 rounded-md border border-border bg-background p-3 font-normal outline-none transition focus:border-accent" name="message"></textarea>
        </label>
        <Button type="submit">
          <Send class="h-4 w-4" />
          Send Message
        </Button>
      </form>
    </div>
  </section>
</template>
