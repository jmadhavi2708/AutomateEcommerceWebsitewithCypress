describe('My First Test Suite',function()
{
    it('My First Test Case',function()
    {
        cy.visit('https://automationintesting.online/');

    // Click the Contact link
    cy.get('a[href="/#contact"]').click();

    // Verify that URL contains #contact
    cy.url().should('include', '#contact');
    cy.get('input[data-testid ="ContactName"]').type('Madhavi')
    cy.get('input[data-testid ="ContactEmail"]').type('itsjmadhavi@gmail.com')
    cy.get('input[data-testid ="ContactPhone"]').type('44-123456789')
    cy.get('input[data-testid ="ContactSubject"]').type('want to book a suite')
    cy.get('#description').type('Please call back')
    cy.contains('Submit').click
        
    })

    it('Booking a suite for Family',function()
    {

    cy.visit('https://www.saucedemo.com/')
    cy.get('input[data-test="username"]').type('standard_user')
    cy.get('input[data-test="password"]').type('secret_sauce')
    cy.get('input[data-test="login-button"]').click()



    })




})