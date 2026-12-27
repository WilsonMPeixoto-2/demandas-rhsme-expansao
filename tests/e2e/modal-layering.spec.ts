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
  const openDrawer = page.getByRole('button', { name: /^abrir$/i }).first();
  await openDrawer.focus();
  await openDrawer.press('Enter');
  const edit = page.getByRole('button', { name: /^editar$/i });
  await edit.focus();
  await edit.press('Enter');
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
  await expect(subject).toBeFocused();
  await page.getByRole('button', { name: /^cancelar$/i }).click();
  await expect(confirmation).toBeVisible();
  await confirmation.getByRole('button', { name: 'Descartar alterações', exact: true }).click();
  await expect(page.getByRole('heading', { name: /editar dados da demanda/i })).toBeHidden();
  await expect(page.getByRole('heading', { name: /processo nº/i })).toBeVisible();
  await expect(edit).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: /processo nº/i })).toBeHidden();
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).pointerEvents)).not.toBe('none');
  await expect(page.locator('body')).not.toHaveAttribute('data-scroll-locked', /.+/);
  await expect(openDrawer).toBeFocused();
});

test('nova demanda sem mudanças fecha e reabre sem confirmação indevida', async ({ page }) => {
  await login(page);
  const trigger = page.getByRole('button', { name: /^nova demanda$/i });
  await trigger.focus();
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: /^nova demanda$/i });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveAttribute('data-scroll-locked', /.+/);
  await expect(trigger).toBeVisible();
  await expect(trigger).toBeFocused();

  await trigger.press('Enter');
  const type = dialog.getByLabel('Tipo', { exact: true });
  await type.selectOption({ index: 1 });
  await type.selectOption('');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);

  await trigger.focus();
  await trigger.press('Enter');
  await dialog.getByLabel('Assunto').fill('Alteração real local');
  await page.keyboard.press('Escape');
  const confirm = page.getByRole('alertdialog', { name: /descartar alterações/i });
  await expect(confirm).toBeVisible();
  await expect(dialog).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog.getByLabel('Assunto')).toHaveValue('Alteração real local');
  await page.keyboard.press('Escape');
  await confirm.getByRole('button', { name: 'Descartar alterações' }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeVisible();
  await expect(page.locator('body')).not.toHaveAttribute('data-scroll-locked', /.+/);
});

test('menu de ações devolve foco ao acionador após cancelar diálogo', async ({ page }) => {
  await login(page);
  await navigateUsingSiteMenu(page, /^todas as demandas$/i);
  const trigger = page.getByRole('button', { name: /mais ações da demanda DEMO-PRO-2026-001/i });
  await trigger.focus();
  await trigger.press('Enter');
  await page.getByRole('menuitem', { name: /^registrar andamento$/i }).press('Enter');
  await expect(page.getByRole('dialog', { name: /^registrar andamento$/i })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: /^registrar andamento$/i })).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await page.getByRole('menuitem', { name: /^excluir$/i }).press('Enter');
  const deleteDialog = page.getByRole('alertdialog', { name: /^excluir demanda/i });
  await expect(deleteDialog).toBeVisible();
  await deleteDialog.getByRole('button', { name: /^cancelar$/i }).click();
  await expect(deleteDialog).toBeHidden();
  await expect(trigger).toBeFocused();
  // Only the local demo fixture; no real data or deployment is touched.
  await expect(page.getByText('Modo de demonstração', { exact: true })).toBeVisible();
  await trigger.press('Enter');
  await page.getByRole('menuitem', { name: /^excluir$/i }).press('Enter');
  await deleteDialog.getByLabel('Motivo da exclusão').fill('Teste local de retorno de foco');
  await deleteDialog.getByRole('button', { name: /^excluir da carteira$/i }).click();
  await expect(deleteDialog).toBeHidden();
  await expect(trigger).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Carteira da equipe', exact: true })).toBeFocused();
});

test('atalho e histórico do navegador não descartam edição aberta no prontuário', async ({ page }) => {
  await login(page);
  await navigateUsingSiteMenu(page, /^todas as demandas$/i);
  const row = page.getByRole('row').nth(1);
  await row.getByRole('button', { name: /^abrir$/i }).click();
  const drawerUrl = page.url();
  await page.getByRole('button', { name: /^editar$/i }).click();
  const subject = page.getByLabel('Assunto', { exact: true });
  await subject.fill('Edição preservada ao navegar');
  await page.keyboard.press('Control+k');
  await expect(page).toHaveURL(drawerUrl);
  await expect(subject).toHaveValue('Edição preservada ao navegar');
  await page.goBack();
  await expect(page).toHaveURL(/\/demandas(?:\?|$)/);
  await expect(subject).toHaveValue('Edição preservada ao navegar');
  await page.goForward();
  await expect(page).toHaveURL(drawerUrl);
  await expect(subject).toHaveValue('Edição preservada ao navegar');
  await page.keyboard.press('Escape');
  await page.getByRole('alertdialog').getByRole('button', { name: /descartar alterações/i }).click();
  await expect(page.getByRole('heading', { name: /processo nº/i })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: /processo nº/i })).toBeHidden();
});
