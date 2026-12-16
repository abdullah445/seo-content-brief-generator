'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { generateBrief, suggestInternalLinks, formatBrief } = require('./index');

function main(argv) {
  const keyword = argv[2];
  const intent = argv[3] || 'informational';
  if (!keyword) {
    console.error('Usage: node src/cli.js "<keyword>" [intent]');
    process.exitCode = 1;
    return;
  }
  const sitemapPath = path.join(__dirname, '..', 'examples', 'fake-sitemap.json');
  const sitemap = JSON.parse(fs.readFileSync(sitemapPath, 'utf8'));
  const brief = generateBrief({ keyword, intent });
  console.log(formatBrief(brief, suggestInternalLinks(keyword, sitemap)));
}

if (require.main === module) main(process.argv);

module.exports = { main };
