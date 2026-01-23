/**
 * Test data fixtures
 * 
 * Centralize test data here for reuse across tests
 */

export const testUsers = {
  validUser: {
    email: 'test@example.com',
    password: 'Test123!@#',
    name: 'Test User',
  },
  invalidUser: {
    email: 'invalid@example.com',
    password: 'wrong',
  },
};

export const testProducts = {
  validProduct: {
    id: '1',
    name: 'Test Product',
    price: 99.99,
    category: 'Baby Gear',
  },
};

// Add more test data as needed
