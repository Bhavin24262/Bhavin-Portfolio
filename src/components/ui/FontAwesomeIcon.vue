<script setup lang="ts">
import { computed } from 'vue';
import { byPrefixAndName, type FontAwesomeIconDefinition } from '@/utils/fontawesome';

const props = defineProps<{
  icon: FontAwesomeIconDefinition | string | [string, string];
}>();

const iconDef = computed(() => {
  if (typeof props.icon === 'object' && !Array.isArray(props.icon) && 'icon' in props.icon) {
    return props.icon as FontAwesomeIconDefinition;
  }
  if (Array.isArray(props.icon)) {
    const [prefix, name] = props.icon;
    const group = (byPrefixAndName as Record<string, Record<string, FontAwesomeIconDefinition>>)[prefix];
    if (group && group[name]) return group[name];
  }
  if (typeof props.icon === 'string') {
    if (props.icon.includes('x-twitter') || props.icon.includes('twitter')) {
      return byPrefixAndName.fab['x-twitter'];
    }
    return byPrefixAndName.fab['threads'];
  }
  return byPrefixAndName.fab['threads'];
});

const viewBox = computed(() => {
  const [w, h] = iconDef.value.icon;
  return `0 0 ${w} ${h}`;
});

const pathData = computed(() => {
  const p = iconDef.value.icon[4];
  return Array.isArray(p) ? p : [p];
});
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="viewBox"
    fill="currentColor"
    aria-hidden="true"
    role="img"
    class="svg-inline--fa inline-block align-[-0.125em]"
  >
    <path v-for="(d, idx) in pathData" :key="idx" :d="d" />
  </svg>
</template>
