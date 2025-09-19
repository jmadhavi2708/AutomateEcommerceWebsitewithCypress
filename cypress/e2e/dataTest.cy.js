describe('Postgres Database Test', () => {
  it('Fetches users from DB', () => {
    cy.task('queryDb', 'SELECT * FROM users LIMIT 1').then((result) => {
      cy.log('User:', JSON.stringify(result));
      expect(result.length).to.be.greaterThan(0);
    });
  });
});