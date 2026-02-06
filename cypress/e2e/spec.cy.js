describe('Test de link pour le lab', () => {
  it('passes', () => {
    cy.visit('http://127.0.0.1:5500/')
    cy.get(':nth-child(2) > .nav-link').click()
    cy.url().should('include', '/blog.html')
  })
})