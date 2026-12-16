'use strict';

/**
 * Suggest internal links by simple word overlap between the keyword
 * and each fake-sitemap page's title + slug. Deterministic and easy
 * to explain: more shared meaningful words = stronger suggestion.
 */

const STOP_WORDS = new Set(['a', 'an', 'the', 'to', 'for', 'of', 'in', 'on', 'and', 'or', 'how', 'what', 'is']);

function tokenise(text) {
  return new Set(
    String(text)
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length > 1 && !STOP_WORDS.has(word))
  );
}

function scorePage(keywordTokens, page) {
  const pageTokens = tokenise(`${page.title || ''} ${page.url || ''}`);
  let score = 0;
  for (const token of keywordTokens) {
    if (pageTokens.has(token)) score += 1;
  }
  return score;
}

function suggestInternalLinks(keyword, sitemap, limit = 3) {
  if (!Array.isArray(sitemap)) throw new TypeError('sitemap must be an array');
  const keywordTokens = tokenise(keyword);
  if (keywordTokens.size === 0) return [];

  return sitemap
    .map((page) => ({ url: page.url, title: page.title, score: scorePage(keywordTokens, page) }))
    .filter((page) => page.score > 0)
    .sort((a, b) => b.score - a.score || a.url.localeCompare(b.url))
    .slice(0, limit);
}

module.exports = { suggestInternalLinks, tokenise };
