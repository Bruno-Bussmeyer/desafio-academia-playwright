import { When } from '../support/bdd.js';
import { HomePage } from '../pages/HomePage.js';
import { BancoQAPage } from '../pages/BancoQAPage.js';
import { expect } from '@playwright/test';

When('acesso a tela Banco QA', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.abrirJanelaBancoQA();

  await expect(page.getByLabel(/valor do depósito/i)).toBeVisible();
});
 
When('deposito o valor de {int}', async ({ page }, valor) => {
  const bancoQaPage = new BancoQAPage(page);
  await bancoQaPage.fazerDeposito(valor);

  await expect(page.getByText(/saldo adicionado com sucesso/i)).toBeVisible();
});