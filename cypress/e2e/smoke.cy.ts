describe('smoke', () => {
  it('loads home', () => {
    cy.visit('/')
    cy.contains('React + Vite Starter').should('exist')
  })
})
