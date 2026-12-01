import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('badge：语义、数值、显隐、圆点与提示', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-badge')).toHaveCount(6);
  await expect(basic.locator('.u-badge--info')).toContainText('内测');
  await expect(basic.locator('.u-badge--success')).toContainText(['已发布', '']);
  await expect(basic.locator('.u-badge--warning')).toContainText('审核中');
  await expect(basic.locator('.u-badge--danger')).toContainText('失败');
  await expect(basic.locator('.u-badge--dot')).toHaveAttribute('aria-label', '运行中');
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  await expect(features.locator('.u-badge')).toHaveCount(4);
  await expect(features.locator('.u-badge').nth(0)).toHaveText('99+');
  await expect(features.locator('.u-badge').nth(1)).toHaveText('可见');
  await expect(features.locator('.u-badge').nth(2)).toHaveText('8');
  await expect(features.locator('.u-badge').nth(2)).toHaveAttribute('title', '8 条未读消息');
  await expect(features.locator('.u-badge--dot')).toHaveAttribute('aria-hidden', 'true');
  await captureStep(page, testInfo, '02-features');

  const numbers = page.locator('#numbers');
  await expect(numbers.locator('.u-badge')).toHaveCount(5);
  await expect(numbers.locator('.u-badge').nth(0)).toHaveText('8');
  await expect(numbers.locator('.u-badge').nth(1)).toHaveText('99+');
  await expect(numbers.locator('.u-badge').nth(2)).toHaveText('0');
  await expect(numbers.locator('.u-badge').nth(3)).toHaveAttribute(
    'style',
    /--uilo-color-action-primary/,
  );
  await captureStep(page, testInfo, '03-numbers');

  expect(errors).toEqual([]);
});
