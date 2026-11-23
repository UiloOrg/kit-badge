# UBadge 徽标

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

状态与分类标签，支持圆点模式。

- 分类：基础
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-badge
```

按需引入样式：

```ts
import '@uilo/kit-badge/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <UBadge label="默认" />
    <UBadge variant="info" label="内测" />
    <UBadge variant="success" label="已发布" />
    <UBadge variant="warning" label="审核中" />
    <UBadge variant="danger" label="失败" />
    <UBadge variant="success" dot label="运行中" />
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
```

## API

### 属性

| 属性        | 类型           | 默认值      | 说明                           |
| ----------- | -------------- | ----------- | ------------------------------ |
| `variant?`  | `BadgeVariant` | `'neutral'` | 语义类型。                     |
| `dot?`      | `boolean`      | `false`     | 只显示状态圆点。               |
| `label?`    | `string`       | `—`         | 文本内容。                     |
| `value?`    | `number        | string`     | `—`                            | 数值或短文本；设置后优先于 label。 |
| `max?`      | `number`       | `99`        | 数字上限，超出显示 `${max}+`。 |
| `showZero?` | `boolean`      | `false`     | value 为 0 时是否显示。        |
| `hidden?`   | `boolean`      | `false`     | 是否隐藏。                     |
| `color?`    | `string`       | `—`         | 自定义背景色；文字使用反色。   |

### 插槽

| 插槽      | 说明         |
| --------- | ------------ |
| `default` | 自定义内容。 |

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：FeaturesDemo
- `NumbersDemo.vue`：NumbersDemo
