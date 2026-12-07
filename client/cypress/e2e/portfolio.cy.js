describe('Portfolio App - End-to-End', () => {
  it('loads the Home page with the hero section', () => {
    cy.visit('/');
    cy.contains('h1', 'My Portfolio').should('be.visible');
    cy.contains('Designing Interactive Worlds').should('be.visible');
    cy.contains('Mission Statement').should('be.visible');
  });

  it('navigates to every page using the nav bar', () => {
    cy.visit('/');
    const pages = [
      { link: 'About', path: '/about', heading: 'About Me' },
      { link: 'Projects', path: '/projects', heading: 'Highlighted Projects' },
      { link: 'Education', path: '/education', heading: 'Education & Qualifications' },
      { link: 'Services', path: '/services', heading: 'Services Offered' },
      { link: 'Contact', path: '/contact', heading: 'Contact Me' },
    ];
    pages.forEach(({ link, path, heading }) => {
      cy.get('.primary-nav').contains('a', link).click();
      cy.location('pathname').should('eq', path);
      cy.contains('h2', heading).should('be.visible');
    });
  });

  it('keeps working when a page is refreshed directly', () => {
    cy.visit('/projects');
    cy.reload();
    cy.contains('h2', 'Highlighted Projects').should('be.visible');
  });

  it('shows validation errors on an empty contact form', () => {
    cy.visit('/contact');
    cy.contains('button', 'Submit').click();
    cy.contains('First name is required.').should('be.visible');
    cy.contains('Email is required.').should('be.visible');
    cy.contains('Message is required.').should('be.visible');
  });

  it('submits the contact form successfully', () => {
    cy.visit('/contact');
    cy.get('#firstName').type('Cypress');
    cy.get('#lastName').type('Tester');
    cy.get('#contactNumber').type('4165550123');
    cy.get('#emailAddress').type('cypress@test.com');
    cy.get('#message').type('Hello! This message was sent by an automated E2E test.');
    cy.contains('button', 'Submit').click();
    cy.get('[role="status"]').should('contain', 'Thank you! Your message has been sent.');
  });

  it('rejects a wrong password on Sign In', () => {
    cy.visit('/signin');
    cy.get('input[name="email"]').type('nobody@example.com');
    cy.get('input[name="password"]').type('wrongpassword');
    cy.contains('button', 'Sign In').click();
    cy.get('.form-error').should('be.visible');
    cy.location('pathname').should('eq', '/signin');
  });

  it('lets the admin sign in, see the Admin page, and sign out', () => {
    cy.visit('/signin');
    // Admin login comes from .env (kept out of GitHub)
    cy.env(['adminEmail', 'adminPassword']).then(({ adminEmail, adminPassword }) => {
      cy.get('input[name="email"]').type(adminEmail);
      cy.get('input[name="password"]').type(adminPassword, { log: false });
    });
    cy.contains('button', 'Sign In').click();
    cy.location('pathname').should('eq', '/admin');
    cy.get('.account-nav').contains('a', 'Admin').should('be.visible');
    cy.contains('button', /Sign Out/).click();
    cy.location('pathname').should('eq', '/');
    cy.get('.account-nav').contains('a', 'Sign In').should('be.visible');
  });
});
