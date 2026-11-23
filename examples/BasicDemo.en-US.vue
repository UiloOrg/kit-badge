<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic badge</h3>
      <UBadge label="Default" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Beta state</h3>
      <UBadge variant="info" label="Beta" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Success state</h3>
      <UBadge variant="success" label="Published" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">In review</h3>
      <UBadge variant="warning" label="In review" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Danger state</h3>
      <UBadge variant="danger" label="Failed" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Running state</h3>
      <UBadge variant="success" dot label="Running" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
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
