
import {Given,When,Then} from "@badeball/cypress-cucumber-preprocessor"
import HomePage from "../../pageObjects/HomePage"
import ProductPage from "../../pageObjects/ProductPage"
import CheckoutPage from "../../pageObjects/CheckoutPage"
import OverviewPage from "../../pageObjects/OverviewPage"



Given("Iam on Ecommerce Page",function(){
  this.homePage = new HomePage();
  this.homePage.goTo();
});

When('I login to the application',function(){

    this.productPage = this.homePage.login(this.data.username,this.data.password)
    this.productPage.verifyProduct()
    this.productPage.addProducts()
   

})

When('I add items to Cart and checkout',function()
{
   this.productPage.verifyProducts()
    this.productPage.addMoreproducts()
    this.checkOutPage=this.productPage.checkCart()



})
When('Validate the total price limit',function()
{
   this.overviewPage = this.checkOutPage.itemsCheckout()



})

Then('verify the Thank you message',function()
{
this.overviewPage.verifyDetails()

})