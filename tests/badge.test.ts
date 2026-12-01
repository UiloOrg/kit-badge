import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UBadge from '../src/UBadge.vue';

describe('UBadge', () => {
  it('渲染文本与语义类名', () => {
    const wrapper = mount(UBadge, { props: { variant: 'success', label: '已发布' } });
    expect(wrapper.text()).toBe('已发布');
    expect(wrapper.classes()).toContain('u-badge--success');
  });

  it('圆点模式提供可访问名称', () => {
    const wrapper = mount(UBadge, { props: { dot: true, label: '运行中' } });
    expect(wrapper.classes()).toContain('u-badge--dot');
    expect(wrapper.attributes('aria-label')).toBe('运行中');
  });

  it('无文本圆点按装饰性内容处理', () => {
    const wrapper = mount(UBadge, { props: { dot: true } });
    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.attributes('aria-label')).toBeUndefined();
  });

  it('支持原生 title', () => {
    const wrapper = mount(UBadge, { props: { value: 8, title: '8 条未读消息' } });
    expect(wrapper.attributes('title')).toBe('8 条未读消息');
  });

  it('数字值支持上限、0 与隐藏', () => {
    expect(mount(UBadge, { props: { value: 120 } }).text()).toBe('99+');
    expect(mount(UBadge, { props: { value: 0 } }).text()).toBe('');
    expect(mount(UBadge, { props: { value: 0, showZero: true } }).text()).toBe('0');
    expect(
      mount(UBadge, { props: { value: 5, hidden: true } })
        .find('.u-badge')
        .exists(),
    ).toBe(false);
  });

  it('自定义背景色', () => {
    const wrapper = mount(UBadge, { props: { value: 3, color: '#6366f1' } });
    expect(wrapper.attributes('style')).toContain('background-color');
  });
});
