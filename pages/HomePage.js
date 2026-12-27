export class HomePage {
  constructor(page) {
    this.page = page;
    this.titulo = page.getByRole('heading', { name: 'Bem-vindo ao Testa aí QA' });
    this.saudacao = page.getByTestId('header-user-name');

    this.botaoBancoQA = page.locator('div').filter({ hasText: /^Banco QA/ }).getByRole('button', { name: 'Acessar' })

  }
    // Não é necessario usar "await this.page.goto('/')" porque a pagina abre automaticamente
    
    async abrirJanelaBancoQA(){
        await this.botaoBancoQA.click();
    }
}
//LEMBRETE: CRIAR EXPECT DENTRO DOS STEPS