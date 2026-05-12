describe('Login', () => {
  it('Deve logar com sucesso', () => { 
    cy.visit('http://localhost:8080') 
    
    cy.get('#email').type('teste@email.com') 
    cy.get('#senha').type('123456') 
    cy.get('#btnLogin').click() 
    
    cy.url().should('include', '/home') 
  })

  it('Deve exibir erro com senha inválida', () => { 
    cy.visit('http://localhost:8080') 
    
    cy.get('#email').type('teste@email.com') 
    cy.get('#senha').type('errado') 
    cy.get('#btnLogin').click() 
    
    cy.contains('Email ou senha incorretos') 
  })
  it('Deve exibir bloqueio de conta após múltiplas tentativas', () => {
    cy.visit('http://localhost:8080') 

    // Tentativa 1 (Neste ponto já assumimos que a conta pode estar "suja" de testes anteriores, 
    // então vamos forçar os cliques repetidos)
    cy.get('#email').type('teste@email.com') 
    cy.get('#senha').type('errado1') 
    cy.get('#btnLogin').click() 

    // Tentativa 2
    cy.get('#senha').clear().type('errado2')
    cy.get('#btnLogin').click()

    // Tentativa 3
    cy.get('#senha').clear().type('errado3')
    cy.get('#btnLogin').click()

    // Valida se a tela exibe o erro de bloqueio vindo da API
    cy.contains('Conta bloqueada por excesso de tentativas')
  })
})