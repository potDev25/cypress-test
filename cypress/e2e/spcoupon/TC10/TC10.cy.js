describe('Testing Python Exec', () => {
    it('Test', () => {
        cy.task("generateCheckUi").then((output) => {
            cy.log(output); // shows "Code written successfully!"
        });
        cy.visit('/')
        cy.checUi();
    })
})