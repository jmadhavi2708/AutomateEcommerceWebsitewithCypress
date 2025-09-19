import OverviewPage from "./OverviewPage"

class CheckoutPage{

itemsCheckout(fname,lname,postcode){

    cy.get('[data-test="title"]').should('contain','Checkout: Your Information')
    cy.get('input[placeholder="First Name"]').type('testuser')
    cy.get('input[name="lastName"]').type('check')
    cy.get('input[placeholder="Zip/Postal Code"]').type('TN11 dNR')
    cy.get('[data-test="continue"]').click()
    return new OverviewPage()
}


}
export default CheckoutPage