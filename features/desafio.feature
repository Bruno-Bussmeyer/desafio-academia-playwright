# language: pt
@desafio
Funcionalidade: Desafio playwright mais cucumber
  Como aluno da academia QA Accenture
  Quero escrever cenários em Gherkin, implementar os steps, organizar o codigo com Page Object, testar pela tela e pela API
  Para explicar meu codigo

    Cenário: Deposito com sucesso pela tela
        Dado que tenho cadastro na plataforma
        Quando quando abro a pagina Banco QA e deposito o valor de 100
        Então deve aparecer a mensagem "Saldo adicionado com sucesso"
