'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { generateBrief, formatBrief } = require('../src/index');

test('informational brief has outline, title and word target', () => {
  const brief = generateBrief({ keyword: 'WordPress Migration Checklist', intent: 'informational' });
  assert.equal(brief.keyword, 'wordpress migration checklist');
  assert.match(brief.suggestedTitle, /Wordpress Migration Checklist/);
  assert.equal(brief.targetWordCount, 1500);
  assert.ok(brief.outline.length >= 4);
  assert.match(brief.outline[0].heading, /What is/);
});

test('intent changes the outline and word target', () => {
  const commercial = generateBrief({ keyword: 'best hosting', intent: 'commercial' });
  const transactional = generateBrief({ keyword: 'hire wordpress developer', intent: 'transactional' });
  assert.match(commercial.outline[0].heading, /Best options/);
  assert.match(transactional.outline[1].heading, /Pricing/);
  assert.notEqual(commercial.targetWordCount, transactional.targetWordCount);
});

test('keyword is normalised (trimmed, single-spaced, lowercased)', () => {
  const brief = generateBrief({ keyword: '  SEO   Basics ' });
  assert.equal(brief.keyword, 'seo basics');
  assert.equal(brief.intent, 'informational'); // default intent
});

test('invalid keyword or intent is rejected', () => {
  assert.throws(() => generateBrief({ keyword: '' }), TypeError);
  assert.throws(() => generateBrief({ keyword: 'x', intent: 'viral' }), /intent must be one of/);
});

test('formatted brief includes outline and checklist', () => {
  const text = formatBrief(generateBrief({ keyword: 'seo basics' }));
  assert.match(text, /Content brief: seo basics/);
  assert.match(text, /Outline:/);
  assert.match(text, /Checklist:/);
});
