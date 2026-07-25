const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const packageMetadata = require('../package.json');

test('the default package bundle is compatible with strict CSP', () => {
    const entryPath = path.resolve(__dirname, '..', packageMetadata.main);
    const source = fs.readFileSync(entryPath, 'utf8');

    assert.doesNotMatch(source, /\beval\s*\(/);
});
