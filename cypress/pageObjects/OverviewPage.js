class OverviewPage{
verifyDetails(){

    cy.get('[data-test="title"]').should('contain','Checkout: Overview')
    cy.get('.summary_total_label').should('contain','43.18')
    cy.get('#finish').click()
    cy.get('[data-test="complete-header"]').should('contain','Thank you for your order!')

    }
}
export default OverviewPage