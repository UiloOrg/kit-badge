<script setup lang="ts">
import { computed } from 'vue';

import type { Props, Slots } from './badge.types';

const props = withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  dot: false,
  label: '',
  max: 99,
  showZero: false,
  hidden: false,
});

defineSlots<Slots>();

const displayValue = computed(() => {
  if (props.dot || props.value === undefined) return '';
  if (props.value === 0 && !props.showZero) return '';
  if (typeof props.value === 'number' && props.value > props.max) return `${props.max}+`;
  return String(props.value);
});

const customStyle = computed(() =>
  props.color
    ? { backgroundColor: props.color, color: 'var(--uilo-color-text-inverse)' }
    : undefined,
);
</script>

<template>
  <span
    v-if="!hidden"
    class="u-badge"
    :class="[`u-badge--${variant}`, { 'u-badge--dot': dot }]"
    :style="customStyle"
    v-bind="dot && label ? { 'aria-label': label } : {}"
  >
    <span v-if="dot" class="u-badge__dot" aria-hidden="true" />
    <template v-else-if="displayValue">{{ displayValue }}</template>
    <template v-else
      ><slot>{{ label }}</slot></template
    >
  </span>
</template>

<style scoped>
.u-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  height: 20px;
  padding: 0 var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-none);
  white-space: nowrap;
}

.u-badge--neutral {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
}

.u-badge--info {
  background: var(--uilo-color-state-info-bg);
  color: var(--uilo-color-state-info-fg);
}

.u-badge--success {
  background: var(--uilo-color-state-success-bg);
  color: var(--uilo-color-state-success-fg);
}

.u-badge--warning {
  background: var(--uilo-color-state-warning-bg);
  color: var(--uilo-color-state-warning-fg);
}

.u-badge--danger {
  background: var(--uilo-color-state-danger-bg);
  color: var(--uilo-color-state-danger-fg);
}

.u-badge--dot {
  width: 8px;
  height: 8px;
  padding: 0;
  background: transparent;
}

.u-badge__dot {
  width: 8px;
  height: 8px;
  border-radius: var(--uilo-radius-full);
  background: currentcolor;
}

.u-badge--dot.u-badge--success {
  color: var(--uilo-color-state-success);
}

.u-badge--dot.u-badge--warning {
  color: var(--uilo-color-state-warning);
}

.u-badge--dot.u-badge--danger {
  color: var(--uilo-color-state-danger);
}

.u-badge--dot.u-badge--info {
  color: var(--uilo-color-state-info);
}

.u-badge--dot.u-badge--neutral {
  color: var(--uilo-color-neutral-400);
}
</style>
