'use strict';

const { generateBrief, INTENTS } = require('./brief');
const { suggestInternalLinks } = require('./internal-links');

function formatBrief(brief, internalLinks = []) {
  const lines = [
    `Content brief: ${brief.keyword}`,
    `Intent: ${brief.intent} | Audience: ${brief.audience} | Target: ~${brief.targetWordCount} words`,
    '',
    `Suggested title: ${brief.suggestedTitle}`,
    `Meta description: ${brief.suggestedMetaDescription}`,
    '',
    'Outline:',
    ...brief.outline.map((section, i) => `  ${i + 1}. ${section.heading}\n     ${section.guidance}`),
    '',
    'Checklist:',
    ...brief.checklist.map((entry) => `  - ${entry}`),
  ];
  if (internalLinks.length > 0) {
    lines.push('', 'Suggested internal links:');
    lines.push(...internalLinks.map((link) => `  - ${link.title} (${link.url}) [score ${link.score}]`));
  }
  return lines.join('\n');
}

module.exports = { generateBrief, suggestInternalLinks, formatBrief, INTENTS };
