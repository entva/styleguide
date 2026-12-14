/* eslint-disable no-unused-vars, no-undef */

// expect: unicorn/prefer-node-protocol
import fs from 'fs';
import { fileURLToPath } from 'node:url';

const fetchData = async () => 1;
const items = [1, 2, 3];
const items2 = [4, 5];
const objects = [{ id: 1 }];
const value = 'value';

// expect: unicorn/no-thenable
const thenable = { then() {} };

// expect: unicorn/no-await-in-promise-methods
await Promise.all([await fetchData(), fetchData()]);

// expect: unicorn/no-single-promise-in-promise-methods
await Promise.all([fetchData()]);

const unnecessaryAwait = async () => {
  // expect: unicorn/no-unnecessary-await
  await 5;
};

// expect: unicorn/no-useless-spread
const uselessArraySpread = [...[1, 2]];

// expect: unicorn/no-useless-fallback-in-spread
const uselessFallback = { ...(thenable || {}) };

// expect: unicorn/no-useless-length-check
const uselessLengthCheck = items.length === 0 || items.every(Boolean);

// expect: unicorn/no-instanceof-builtins
const isArray = value instanceof Array;

// expect: unicorn/no-array-fill-with-reference-type
const sharedRows = new Array(3).fill([]);

class Accessor {
  constructor() {
    // expect: unicorn/prefer-class-fields
    this.count = 1;
  }

  get name() {
    // expect: unicorn/no-accessor-recursion
    return this.name;
  }
}

if (typeof value !== 'string') {
  // expect: unicorn/prefer-type-error
  throw new Error('value must be a string');
}

// expect: unicorn/error-message
const emptyError = new Error();

// expect: unicorn/throw-new-error
const withoutNew = () => { throw Error('failed'); };

// expect: unicorn/prefer-number-properties
const notANumber = isNaN(1);

// expect: unicorn/prefer-at
const lastItem = items[items.length - 1];

// expect: unicorn/prefer-includes
const hasItem = items.indexOf(1) !== -1;

// expect: unicorn/prefer-spread
const concatenated = items.concat(items2);

// expect: unicorn/prefer-array-find
const firstMatch = objects.filter(({ id }) => id === 1)[0];

// expect: unicorn/prefer-global-this
const timer = window.setTimeout(() => {}, 1);

// expect: unicorn/prefer-top-level-await
(async () => {
  await fetchData();
})();

// expect: unicorn/no-array-sort
const sorted = items.sort();

// expect: unicorn/no-array-reverse
const reversed = items.reverse();

// expect: unicorn/no-negated-condition
const negated = !value ? 'a' : 'b';

switch (value) {
  // expect: unicorn/switch-case-braces
  case 'a':
    console.warn('a');
    break;
  // expect: unicorn/switch-case-braces
  default:
    break;
}

// expect: unicorn/no-zero-fractions
const zeroFraction = 1.0;

// expect: unicorn/numeric-separators-style
const bigNumber = 1000000;

try {
  fetchData();
// expect: unicorn/catch-error-name
} catch (err) {
  console.warn(err);
}

// expect: prefer-object-has-own
const hasOwn = Object.prototype.hasOwnProperty.call(objects, 'id');

// expect: unicorn/prefer-import-meta-properties
const currentFile = fileURLToPath(import.meta.url);

// expect: unicorn/prefer-structured-clone
const cloned = JSON.parse(JSON.stringify(objects));

// expect: unicorn/prefer-string-replace-all
const replaced = value.replace(/a/g, 'b');

try {
  fetchData();
// expect: unicorn/prefer-optional-catch-binding
} catch (error) {
  console.warn('failed');
}

// expect: unicorn/prefer-array-flat, unicorn/prefer-spread
const flattened = [].concat(...objects);

// expect: unicorn/prefer-array-flat-map
const flatMapped = objects.map(({ id }) => [id]).flat();

// expect: unicorn/prefer-date-now
const timestamp = new Date().getTime();

// expect: unicorn/prefer-regexp-test
const matches = /a/.exec(value) !== null;

// expect: unicorn/prefer-string-slice
const sliced = value.substr(1);

// expect: unicorn/prefer-bigint-literals
const bigint = BigInt(1);
