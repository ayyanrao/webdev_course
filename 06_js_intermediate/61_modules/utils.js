// FILE: 61_modules/utils.js
// This module exports utility functions.

// Named export: A function to format currency.
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

// Named export: A function to generate a random ID.
export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};

// You can also group your exports at the end of the file.
const privateFunction = () => {
  console.log("This function is not exported and cannot be used outside this module.");
};
