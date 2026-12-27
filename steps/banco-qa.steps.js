import { expect } from '@playwright/test';
import { When, Then } from '../support/bdd.js';
import { HomePage } from '../pages/HomePage.js';
import { BancoQAPage } from '../pages/BancoQAPage.js';
 
When('abro o módulo Banco QA', async ({ page }) => {
  const home = new HomePage(page);
  await home.abrirJanelaBancoQA();
});
 
When('deposito {int} no Banco QA', async ({ page }, valor) => {
  const banco = new BancoQAPage(page);
  await banco.fazerDeposito(valor);
});
 
Then('vejo a mensagem {string} no Banco QA', async ({ page }, texto) => {
  await expect(page.getByText(texto)).toBeVisible();
});