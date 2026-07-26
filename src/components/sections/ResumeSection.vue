<script setup lang="ts">
import { Download, FileText } from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
import SectionHeader from '@/components/ui/SectionHeader.vue';
import { profile } from '@/data/portfolio';
</script>

<template>
  <section id="resume" class="bg-muted/35">
    <div class="section-shell" data-reveal>
      <div class="technical-card grid gap-8 overflow-hidden p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <div>
          <SectionHeader
            eyebrow="Resume"
            title="Download the original resume."
            copy="The portfolio content is extracted from the provided PDF. The original resume remains available for direct review."
          />
        </div>
        <div class="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Button :href="profile.resume" download size="lg">
            <Download class="h-4 w-4" />
            Download PDF
          </Button>
          <Button :href="profile.resume" variant="secondary" size="lg">
            <FileText class="h-4 w-4" />
            Open Resume
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>
