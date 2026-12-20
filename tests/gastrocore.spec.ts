
import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - Testes E2E', () => {

  test('1 - Deve acessar a página inicial', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('2 - Deve apresentar a tela de autenticação', async ({ page }) => {
    await page.goto('/');

    const campos = page.locator('input');

    await expect(campos.first()).toBeVisible();
  });

  test('3 - Deve apresentar controles de interação', async ({ page }) => {
    await page.goto('/');

    const botoes = page.locator('button');

    await expect(botoes.first()).toBeVisible();
  });

});
