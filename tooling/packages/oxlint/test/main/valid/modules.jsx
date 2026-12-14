/* eslint-disable no-unused-vars */

import 'eslint-plugin-import';
import pkg from '../../package';

console.warn('Used dep', pkg);

const requireInFunc = () => require('node:path');

const dynamicRequire = () => require(`${'path'}`);

export const notDefault = 1;
