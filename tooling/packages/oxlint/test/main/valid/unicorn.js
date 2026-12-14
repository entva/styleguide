/* eslint-disable no-unused-vars, no-undef */

import fs from 'node:fs';

const fetchData = async () => 1;
const items = [1, 2, 3];
const items2 = [4, 5];
const objects = [{ id: 1 }];
const value = 'value';

const notThenable = { next() {} };

await Promise.all([fetchData(), fetchData()]);
await fetchData();
await Promise.all([fetchData(), fetchData()]);

const usefulSpread = [...items, ...items2];
const usefulObjectSpread = { ...notThenable, extra: 1 };
const lengthCheck = items.length > 0 && items.every(Boolean);

const isArray = Array.isArray(value);
const distinctRows = Array.from({ length: 3 }, () => []);

class Accessor {
  #name = 'name';
  count = 1;

  get name() {
    return this.#name;
  }
}

if (typeof value !== 'string') {
  throw new TypeError('value must be a string');
}

const withMessage = new Error('failed');
const throwsWithNew = () => { throw new Error('failed'); };

const notANumber = Number.isNaN(1);
const finite = Number.isFinite(1);
const lastItem = items.at(-1);
const hasItem = items.includes(1);
const concatenated = [...items, ...items2];
const firstMatch = objects.find(({ id }) => id === 1);
const timer = globalThis.setTimeout(() => {}, 1);

await fetchData();

const sorted = items.toSorted();
const reversed = items.toReversed();
const affirmative = value ? 'a' : 'b';

switch (value) {
  case 'a': {
    console.warn('a');
    break;
  }
  default: {
    break;
  }
}

const fraction = 1.5;
const integer = 1;
const bigNumber = 1_000_000;
const smallNumber = 1000;
const groupedSmallNumber = 1_000;
const ungroupedBigNumber = 1000000;

try {
  fetchData();
} catch (error) {
  console.warn(error);
}

const hasOwn = Object.hasOwn(objects, 'id');
const currentFile = import.meta.filename;
const cloned = structuredClone(objects);

try {
  fetchData();
} catch {
  console.warn('failed');
}

const flattened = objects.flat();
const flatMapped = objects.flatMap(({ id }) => [id]);
const timestamp = Date.now();
const matches = /a/.test(value);
const sliced = value.slice(1);
const bigint = 1n;
