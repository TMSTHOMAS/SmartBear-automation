describe('validar login de usuário', () => {
    beforeEach(() => {
        cy.visit('https://bearstore-testsite.smartbear.com/login');
    });

    it('Login com sucesso', () => {
        cy.get('#UsernameOrEmail').type('jhonDoe01')
        cy.get('#Password').type('q1w2e3')    
        cy.get('.btn-login').click()

        cy.url().should('eq', 'https://bearstore-testsite.smartbear.com/')
        cy.contains('Welcome to our store.').should('be.visible')
    })

        it('Login com falha', () => {
        cy.get('#UsernameOrEmail').type('jhonDoe01')
        cy.get('#Password').type('q1w3')    
        cy.get('.btn-login').click()

        cy.url().should('eq', 'https://bearstore-testsite.smartbear.com/login')
        cy.contains('The credentials provided are incorrect').should('be.visible')
    })

        it('Login sem credenciais', () => {
        cy.get('#UsernameOrEmail')
        cy.get('#Password') 
        cy.get('.btn-login').click()

        cy.url().should('eq', 'https://bearstore-testsite.smartbear.com/login')
        cy.contains('The credentials provided are incorrect').should('be.visible')
    })
    
})
