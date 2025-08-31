Cypress.Commands.add('checkInput', (selector, label) => {
    cy.get(`${selector}`).should('be.visible');
    cy.get('label').contains(`${label}`).should('be.visible');
})

Cypress.Commands.add('checkButton', (selector, label) => {
    cy.get(`${selector}`).should('be.visible');
    cy.get('button').contains(`${label}`).should('be.visible');
})