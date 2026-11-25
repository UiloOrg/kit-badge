# UBadge 徽标

[English](https://github.com/UiloOrg/kit-badge/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

状态与分类标签，支持圆点模式。

- 分类：基础
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-badge](https://github.com/UiloOrg/kit-badge)

## 安装

```bash
pnpm add @uilo/kit-badge
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：数值与显隐
- `NumbersDemo.vue`：数值与颜色

## API

### 属性

| 属性        | 类型               | 默认值      | 说明                               |
| ----------- | ------------------ | ----------- | ---------------------------------- |
| `variant?`  | `BadgeVariant`     | `'neutral'` | 语义类型。                         |
| `dot?`      | `boolean`          | `false`     | 只显示状态圆点。                   |
| `label?`    | `string`           | `—`         | 文本内容。                         |
| `value?`    | `number \| string` | `—`         | 数值或短文本；设置后优先于 label。 |
| `max?`      | `number`           | `99`        | 数字上限，超出显示 `${max}+`。     |
| `showZero?` | `boolean`          | `false`     | value 为 0 时是否显示。            |
| `hidden?`   | `boolean`          | `false`     | 是否隐藏。                         |
| `color?`    | `string`           | `—`         | 自定义背景色；文字使用反色。       |

### 插槽

| 插槽      | 参数 | 说明         |
| --------- | ---- | ------------ |
| `default` | —    | 自定义内容。 |

### 类型定义

#### `BadgeVariant`

徽标语义。

```ts
'neutral' | 'info' | 'success' | 'warning' | 'danger';
```
