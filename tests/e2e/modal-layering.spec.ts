import { navigateUsingSiteMenu } from './helpers/siteNavigation';
import { expect, test } from '@playwright/test';

async function login(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByPlaceholder('usuario@rioeduca.net').fill('teste@rioeduca.net');
  await page.getByLabel('Senha', { exact: true }).fill('senha-local-teste');
  await page.getByRole('button', { name: /acessar sistema/i }).click();
  await expect(page.getByRole('button', { name: /sair/i })).toBeVisible();
}

test('modal de edição permanece interativo acima do drawer', async ({ page }) => {
  await login(page);
  await navigateUsingSiteMenu(page, /^todas as demandas$/i);
  await page.getByRole('button', { name: /^abrir$/i }).first().click();
  await page.getByRole('button', { name: /^editar$/i }).click();
  await expect(page.getByRole('heading', { name: /editar dados da demanda/i })).toBeVisible();
  await page.getByRole('button', { name: /^cancelar$/i }).click();
  await expect(page.getByRole('heading', { name: /editar dados da demanda/i })).toBeHidden();
  await expect(page.getByRole('heading', { name: /processo nº/i })).toBeVisible();
});

test('confirmação de descarte sobre edição mantém a pilha e o foco', async ({ page }) => {
  await login(page);
  await navigateUsingSiteMenu(page, /^todas as demandas$/i);
  await page.getByRole('button', { name: /^abrir$/i }).first().click();
  await page.getByRole('button', { name: /^editar$/i }).click();
  const subject = page.getByLabel('Assunto', { exact: true });
  await subject.fill('Assunto alterado em cenário local');
  await page.keyboard.press('Escape');
  const confirmation = page.getByRole('alertdialog');
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toContainText('Descartar alterações?');
  await expect(confirmation.locator('xpath=..')).toHaveJSProperty('tagName', 'BODY');
  await expect(page.locator('body')).toHaveAttribute('data-scroll-locked', /^[1-9]\d*$/);
  await expect(confirmation.locator(':focus')).toHaveCount(1);
  for (let index = 0; index < 4; index += 1) {
    await page.keyboard.press('Tab');
    await expect(confirmation.locator(':focus')).toHaveCount(1);
  }
  await page.keyboard.press('Escape');
  await expect(confirmation).toBeHidden();
  await expect(subject).toHaveValue('Assunto alterado em cenário local');
  await page.getByRole('button', { name: /^cancelar$/i }).click();
  await expect(confirmation).toBeVisible();
  await confirmation.getByRole('button', { name: 'Descartar alterações', exact: true }).click();
  await expect(page.getByRole('heading', { name: /editar dados da demanda/i })).toBeHidden();
  await expect(page.getByRole('heading', { name: /processo nº/i })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: /processo nº/i })).toBeHidden();
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).pointerEvents)).not.toBe('none');
  await expect(page.locator('body')).not.toHaveAttribute('data-scroll-locked', /.+/);
});
