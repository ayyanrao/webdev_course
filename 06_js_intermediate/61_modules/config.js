// FILE: 61_modules/config.js
// This module exports configuration constants.

// Default export: A single value or object that is the "main" export.
// You can only have one default export per module.
export default {
  apiVersion: 'v1.2',
  apiKey: 'ak_test_1234567890abcdef'
};

// Named export: You can have multiple named exports.
// They are imported using their exact name.
export const THEME = 'dark';
export const MAX_ITEMS = 50;
