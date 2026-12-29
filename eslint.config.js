'use strict';

const firebaseRulesPlugin = require('@firebase/eslint-plugin-security-rules').default;

module.exports = [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'public/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
