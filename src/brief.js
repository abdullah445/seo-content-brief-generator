'use strict';

/**
 * Rules-based content brief generation.
 * No AI model, no API calls: the outline comes from fixed templates
 * chosen by search intent, filled in with the keyword.
 */

const INTENTS = ['informational', 'commercial', 'transactional', 'navigational'];

// Each template is a list of [heading, guidance] pairs.
// "{keyword}" is replaced with the title-cased keyword.
const TEMPLATES = {
  informational: [
    ['What is {keyword}?', 'Define the topic in plain language in the first 100 words.'],
    ['Why {keyword} matters', 'Explain the problem it solves and who it affects.'],
    ['How {keyword} works, step by step', 'Numbered steps a beginner can follow.'],
    ['Common mistakes to avoid', 'List pitfalls, with how to spot and fix each one.'],
    ['Frequently asked questions', 'Answer 3-5 real questions in 2-3 sentences each.'],
  ],
  commercial: [
    ['Best options for {keyword}', 'Shortlist the leading options up front.'],
    ['How we compared them', 'State the criteria: price, features, support, ease of use.'],
    ['Option-by-option breakdown', 'Pros, cons and who each option suits.'],
    ['Which one should you choose?', 'Give a clear recommendation per use case.'],
    ['Frequently asked questions', 'Answer pricing and switching questions.'],
  ],
  transactional: [
    ['{keyword}: what you get', 'Summarise the offer, deliverables and timeframe.'],
    ['Pricing and packages', 'Show prices or ranges; hide nothing important.'],
    ['How to get started', 'One clear next step and what happens after it.'],
    ['Proof it works', 'Results, reviews or examples the reader can verify.'],
    ['Frequently asked questions', 'Remove the last objections before the CTA.'],
  ],
  navigational: [
    ['{keyword}: official links', 'Link to the official page, login and support.'],
    ['What you can do there', 'Summarise the main tasks users come to complete.'],
    ['Troubleshooting access problems', 'Cover login, password and account issues.'],
  ],
};

const WORD_COUNT_TARGETS = {
  informational: 1500,
  commercial: 1800,
  transactional: 800,
  navigational: 500,
};

function normaliseKeyword(keyword) {
  if (typeof keyword !== 'string' || keyword.trim() === '') {
    throw new TypeError('keyword must be a non-empty string');
  }
  return keyword.trim().replace(/\s+/g, ' ').toLowerCase();
}

function titleCase(text) {
  return text.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function generateBrief({ keyword, intent = 'informational', audience = 'general readers' } = {}) {
  const cleanKeyword = normaliseKeyword(keyword);
  if (!INTENTS.includes(intent)) {
    throw new TypeError(`intent must be one of: ${INTENTS.join(', ')}`);
  }
  const titled = titleCase(cleanKeyword);

  return {
    keyword: cleanKeyword,
    intent,
    audience,
    suggestedTitle: `${titled}: A Practical Guide`,
    suggestedMetaDescription:
      `Learn about ${cleanKeyword} — what it is, why it matters, ` +
      'and the steps to get it right. Written for ' + audience + '.',
    targetWordCount: WORD_COUNT_TARGETS[intent],
    outline: TEMPLATES[intent].map(([heading, guidance]) => ({
      heading: heading.replaceAll('{keyword}', titled),
      guidance,
    })),
    checklist: [
      `Use "${cleanKeyword}" in the title, first paragraph and one subheading.`,
      'Answer the main question in the first 100 words.',
      'Add internal links to related pages (see suggestions).',
      'Add descriptive alt text to every image.',
      'End with one clear call to action.',
    ],
  };
}

module.exports = { generateBrief, normaliseKeyword, titleCase, INTENTS };
