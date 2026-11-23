<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础徽标</h3>
      <UBadge label="默认" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">内测状态</h3>
      <UBadge variant="info" label="内测" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">成功状态</h3>
      <UBadge variant="success" label="已发布" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">进行中状态</h3>
      <UBadge variant="warning" label="审核中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">危险状态</h3>
      <UBadge variant="danger" label="失败" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">运行状态</h3>
      <UBadge variant="success" dot label="运行中" />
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
