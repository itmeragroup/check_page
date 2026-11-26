// Chạy: node page-key.test.mjs
import assert from 'node:assert/strict';
import { pageKey } from './page-key.js';

assert.equal(pageKey('https://www.facebook.com/Ten-Page/?ref=x'), 'ten-page');
assert.equal(pageKey('m.facebook.com/ten-page'), 'ten-page');
assert.equal(pageKey('https://facebook.com/profile.php?id=123'), '123');
assert.equal(pageKey('fb.com/pages/abc/999'), '999');
assert.equal(pageKey('https://facebook.com.evil.vn/ten-page'), null);
assert.equal(pageKey('https://notfacebook.com/ten-page'), null);
assert.equal(pageKey('https://facebook.com/'), null);
assert.equal(pageKey('  '), null);
console.log('ok');
