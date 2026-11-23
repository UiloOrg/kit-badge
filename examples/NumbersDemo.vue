<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">小数值</h3>
      <UBadge :value="8" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大数值</h3>
      <UBadge :value="120" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">零值</h3>
      <UBadge :value="0" show-zero />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义颜色</h3>
      <UBadge :value="3" color="var(--uilo-color-action-primary)" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">点状徽标</h3>
      <UBadge dot variant="success" label="运行中" />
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
