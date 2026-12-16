'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { suggestInternalLinks, tokenise } = require('../src/internal-links');
const sitemap = require('../examples/fake-sitemap.json');

test('most relevant fake-sitemap page ranks first', () => {
  const links = suggestInternalLinks('wordpress migration checklist', sitemap);
  assert.ok(links.length > 0);
  assert.equal(links[0].url, '/blog/website-migration-checklist/');
  assert.ok(links[0].score >= links[links.length - 1].score);
});

test('unrelated pages are not suggested', () => {
  const links = suggestInternalLinks('wordpress migration checklist', sitemap);
  assert.ok(!links.some((link) => link.url === '/contact/'));
});

test('limit is respected and no match returns empty list', () => {
  assert.equal(suggestInternalLinks('wordpress', sitemap, 1).length, 1);
  assert.deepEqual(suggestInternalLinks('quantum gardening', sitemap), []);
});

test('tokenise drops stop words and punctuation', () => {
  assert.deepEqual([...tokenise('How to migrate a WordPress site!')].sort(), ['migrate', 'site', 'wordpress']);
});

test('non-array sitemap is rejected', () => {
  assert.throws(() => suggestInternalLinks('seo', 'not-an-array'), TypeError);
});
