/* eslint-disable @typescript-eslint/no-unused-vars */

// expect: no-object-constructor
const objInstance = new Object({});

const objWihMetods = {
  // expect: object-shorthand
  hello: function() {
    console.warn('hello');
  },
};

const objQuoteProps = {
  // expect: quote-props
  'a': 1,
};

// expect: no-prototype-builtins
objQuoteProps.hasOwnProperty('a');

// expect: prefer-object-has-own
Object.prototype.hasOwnProperty.call(objQuoteProps, 'a');

// expect: prefer-object-spread
const mergedObj = Object.assign({}, { a: 1 }, { b: 2 });

const objectProps = { a: 1 };
// expect: @typescript-eslint/dot-notation
const props = objectProps['a'];

// expect: no-multi-spaces, @stylistic/list-style
const spacedObject = {  a: 1};
