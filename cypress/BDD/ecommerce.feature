Feature: End to end Ecommerce validation

Scenario: Ecommerce products delivery

Given Iam on Ecommerce Page
When I login to the application
And I add items to Cart and checkout
And Validate the total price limit
Then verify the Thank you message