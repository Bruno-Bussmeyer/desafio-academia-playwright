import { When } from '../support/bdd.js';
import { HomePage } from '../pages/HomePage.js';
import { BancoQAPage } from '../pages/BancoQAPage.js';
 
When('acesso a tela Banco QA', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.abrirJanelaBancoQA();
});
 
When('deposito o valor de {int}', async ({ page }, valor) => {
  const bancoQaPage = new BancoQAPage(page);
  await bancoQaPage.fazerDeposito(valor);
});