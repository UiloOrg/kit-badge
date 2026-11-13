<script setup lang="ts">
import type { Props, Slots } from './badge.types';

withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  dot: false,
  label: '',
});

defineSlots<Slots>();
</script>

<template>
  <span
    class="u-badge"
    :class="[`u-badge--${variant}`, { 'u-badge--dot': dot }]"
    :aria-label="dot ? label || undefined : undefined"
  >
    <span v-if="dot" class="u-badge__dot" aria-hidden="true" />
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
