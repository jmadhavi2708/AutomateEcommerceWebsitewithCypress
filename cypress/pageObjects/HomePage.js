import ProductPage from "./ProductPage"

class HomePage{
goTo()
{
     cy.visit("https://www.saucedemo.com/")
       
}
login(username,password)
{

     cy.get('input[data-test="username"]').type(username)
    cy.get('input[data-test="password"]')
    .should('not.be.disabled').type(password)
    cy.get('input[data-test="login-button"]').click()
    return new ProductPage()

}
}
export default HomePage