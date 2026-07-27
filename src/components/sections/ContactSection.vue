<script setup lang="ts">
import {
  Facebook,
  Instagram,
  Link,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Twitter,
  Youtube,
} from 'lucide-vue-next';
import { ref } from 'vue';
import Button from '@/components/ui/Button.vue';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { contactLinks } from '@/data/portfolio';

const iconMap = {
  Email: Mail,
  Phone,
  Location: MapPin,
};

const message = ref('');

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/bhavin_24262/', icon: Instagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bhavin24262', icon: Linkedin },
  { label: 'Threads', href: 'https://www.threads.net/@bhavin_24262', icon: MessageCircle },
  { label: 'Facebook', href: 'https://www.facebook.com/bhavin.kumar.24262', icon: Facebook },
  { label: 'Twitter', href: 'https://mobile.twitter.com/bhavin24262', icon: Twitter },
  { label: 'YouTube', href: 'https://www.youtube.com/c/MusicalWorldofBhavin9122124262?sub_confirmation=1', icon: Youtube },
  { label: 'Telegram', href: 'https://t.me/bhavin_24262', icon: MessageCircle },
  { label: 'Linktree', href: 'https://linktr.ee/bhavin_24262', icon: Link },
];

const sendMail = () => {
  const body = message.value.trim();
  if (!body) return;
  const subject = encodeURIComponent('Message from portfolio website');
  window.location.href = `mailto:bhavink1235@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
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

        <div class="technical-card p-5">
          <p class="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">Social</p>
          <div class="flex flex-wrap gap-3">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-foreground transition hover:border-accent hover:text-accent"
              :aria-label="social.label"
            >
              <component :is="social.icon" class="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <form class="technical-card grid gap-4 p-6" @submit.prevent="sendMail">
        <label class="grid gap-2 text-sm font-semibold">
          Message
          <textarea
            v-model="message"
            class="min-h-36 rounded-md border border-border bg-background p-3 font-normal outline-none transition focus:border-accent"
            placeholder="Write your message here"
          ></textarea>
        </label>
        <Button type="submit">
          <Send class="h-4 w-4" />
          Send Message
        </Button>
      </form>
    </div>
  </section>
</template>
