/** 徽标语义。 */
export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/** 徽标属性。 */
export interface Props {
  /**
   * 语义类型。
   * @default 'neutral'
   */
  variant?: BadgeVariant;
  /**
   * 只显示状态圆点。
   * @default false
   */
  dot?: boolean;
  /** 文本内容。 */
  label?: string;
  /**
   * 数值或短文本；设置后优先于 label。
   * @en Numeric or short value; takes precedence over label.
   */
  value?: number | string;
  /**
   * 数字上限，超出显示 `${max}+`。
   * @default 99
   * @en Maximum number before showing `${max}+`.
   */
  max?: number;
  /**
   * value 为 0 时是否显示。
   * @default false
   * @en Whether to show a zero value.
   */
  showZero?: boolean;
  /**
   * 是否隐藏。
   * @default false
   * @en Whether to hide the badge.
   */
  hidden?: boolean;
  /**
   * 自定义背景色；文字使用反色。
   * @en Custom background color; text uses the inverse color.
   */
  color?: string;
}

/** 徽标插槽。 */
export interface Slots {
  /** 自定义内容。 */
  default: () => unknown;
}
