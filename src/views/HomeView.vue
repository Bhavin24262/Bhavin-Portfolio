<script setup lang="ts">
import { onMounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '@/components/sections/HeroSection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import SkillsSection from '@/components/sections/SkillsSection.vue';
import TimelineSection from '@/components/sections/TimelineSection.vue';
import ProjectsSection from '@/components/sections/ProjectsSection.vue';
import CredentialsSection from '@/components/sections/CredentialsSection.vue';
import ResumeSection from '@/components/sections/ResumeSection.vue';
import ContactSection from '@/components/sections/ContactSection.vue';
import GearPuzzle from '@/components/game/GearPuzzle.vue';

gsap.registerPlugin(ScrollTrigger);

onMounted(() => {
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
          },
        },
      );
    });
  });

  return () => ctx.revert();
});
</script>

<template>
  <HeroSection />
  <AboutSection />
  <SkillsSection />
  <TimelineSection />
  <ProjectsSection />
  <CredentialsSection />
  <section id="game" class="section-shell" data-reveal>
    <div class="mb-8">
      <span class="section-eyebrow">Interactive Lab</span>
      <h2 class="section-title">Gear Alignment Puzzle</h2>
      <p class="section-copy">
        Rotate each gear to align the drive train. The puzzle is lightweight, responsive, keyboard friendly, and built to echo mechanical power transfer.
      </p>
    </div>
    <GearPuzzle />
  </section>
  <ResumeSection />
  <ContactSection />
</template>
