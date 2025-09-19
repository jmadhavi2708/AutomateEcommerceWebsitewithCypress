import CheckoutPage from "./CheckoutPage"

class ProductPage{

verifyProduct(){
    cy.url().should('include','/inventory.html')
}

addProducts(){

    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('.shopping_cart_link').click()
}
verifyProducts(){
    cy.url().should('include','/cart')
    cy.get('.inventory_item_name').should('contain','Sauce Labs Backpack')

}
addMoreproducts(){
    cy.contains('Continue Shopping').click()
    cy.get('.app_logo').should('contain','Swag Labs')
    cy.contains('Add to cart').last().click()
    cy.get('.shopping_cart_link').click()
}
checkCart(){
     cy.get('[data-test="title"]').should('contain','Your Cart')
     cy.contains('button','Checkout').click()
      return new CheckoutPage()

}
}
export default ProductPage