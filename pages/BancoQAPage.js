export class BancoQAPage {
    constructor(page){
        this.page = page;        
        //Caminho encontrato pelo devtools, o "i" no final é para ignorar maisculas e minusculas
        this.campoValorDeposito = page.getByLabel(/valor do depósito/i);
        this.botaoDepositar = page.getByRole('button', { name: /adicionar saldo/i });
    }

    async fazerDeposito(valor) {        
        await this.campoValorDeposito.fill(String(valor));
        await this.botaoDepositar.click();
    }
}