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
});
