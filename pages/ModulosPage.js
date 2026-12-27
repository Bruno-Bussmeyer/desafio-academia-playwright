export class ModuloPage {
    constructor(page) {
        this.page = page;
        //Uso do locator com o Playwright para localizar o botão de acesso da pagina Banco QA, como foi explicado na aula 4
        this.botaoBancoQA = page.locator('div').filter({ hasText: /^Banco QA/ }).getByRole('button', { name: 'Acessar' })
    }

    // Não é necessario usar "await this.page.goto('/')" 
    //porque a pagina abre automaticamente
    
    async abrirJanelaBancoQA(){
        await this.botaoBancoQA.click();
    }
}
//LEMBRETE: CRIAR EXPECT DENTRO DOS STEPS