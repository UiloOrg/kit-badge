<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="badge-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Value 120</h3>
      <UBadge :value="120" :max="99" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Visibility control</h3>
      <UBadge label="Visible" :hidden="false" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Hover title</h3>
      <UBadge :value="8" title="8 unread messages" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Decorative dot</h3>
      <UBadge variant="danger" dot />
    </section>
  </div>
</template>

<style scoped>
.badge-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
