describe('Tests for saucedemo website',function()
{
    before(function()
    {
      this.data=data
      this.homePage=HomePage

    })


it('login to saucedemo website',function(){

    cy.visit('https://www.saucedemo.com/')
    cy.get('input[data-test="username"]').type('standard_user')
    cy.get('input[data-test="password"]')
    .should('not.be.disabled').type('secret_sauce')
    cy.get('input[data-test="login-button"]').click()
    cy.url().should('include','/inventory.html')
    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('.shopping_cart_link').click()
    cy.url().should('include','/cart')
    cy.get('.inventory_item_name').should('contain','Sauce Labs Backpack')
    cy.contains('Continue Shopping').click()
    cy.get('.app_logo').should('contain','Swag Labs')
    cy.contains('Add to cart').last().click()
    cy.get('.shopping_cart_link').click()
    cy.get('[data-test="title"]').should('contain','Your Cart')
    cy.contains('button','Checkout').click()
    cy.get('[data-test="title"]').should('contain','Checkout: Your Information')
    cy.get('input[placeholder="First Name"]').type('Madhavi')
    cy.get('input[name="lastName"]').type("J")
    cy.get('input[placeholder="Zip/Postal Code"]').type('TN9 2DR')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="title"]').should('contain','Checkout: Overview')
    cy.get('.summary_total_label').should('contain','43.18')
    cy.get('#finish').click()
    cy.get('[data-test="complete-header"]').should('contain','Thank you for your order!')



})
it('login error validation',function()
{
    cy.visit('https://www.saucedemo.com/')
    cy.get('input[data-test="username"]').type('standard_user')
    cy.get('input[data-test="password"]').type('secret')
    cy.get('input[data-test="login-button"]').click()
    cy.get('[data-test="error"]')
      .should('contain.text',"Username and password do not match any user in this service")

})

    it('login to saucedemo website',function(){
    homePage.goTO("https://www.saucedemo.com/")
    const productPage = this.homePage.login(this.data.username,this.data.password)
    productPage.verifyProduct()
    productPage.addProducts()
    productPage.verifyProducts()
    productPage.addMoreproducts()
    const checkOutPage=this.productPage.checkCart()
    const overviewPage = this.checkOutPage.itemsCheckout(this.data.fname,this.data.lname,this.data.postcode)
    overviewPage.verifyDetails()
    
    })

})