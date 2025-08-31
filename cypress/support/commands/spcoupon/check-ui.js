Cypress.Commands.add('checUi', () => {
  cy.checkInput('[name="username"]', 'Your Username')
  cy.checkInput('[name="password"]', 'Your Password')
  cy.checkButton('.btn', 'Sign in')
});
