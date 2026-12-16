# SEO Content Brief Generator

A small Node.js demo that turns a keyword plus search intent into a
structured SEO content brief — suggested title, meta description, heading
outline, word-count target and checklist — with internal-link suggestions
scored against a fake sitemap.

## Problem

Writers often start from just a keyword, so articles miss the search intent,
skip key sections, and forget internal links. A short, consistent brief
fixes the structure before writing starts, which makes content faster to
produce and easier to review.

## Demo scope — not production

This is an original portfolio demo built with fake data only. It is **not**
a production SEO tool:

- It is **rules-based**: fixed templates per intent, filled in with the
  keyword. It uses no AI model, no external API, and no keyword-volume or
  competitor data, and it does not claim to.
- Internal-link suggestions use simple word overlap against the invented
  sitemap in `examples/fake-sitemap.json` — a starting point a human should
  review, not an authority.
- Known limitation: title-casing is naive (for example "Wordpress", not
  "WordPress").
- No client code or client data is used anywhere in this repository.

## How to run

Requires Node.js 18 or newer. There are no external dependencies, so there
is nothing to install.

```bash
# Run the demo
npm run demo
# equivalent: node src/cli.js "wordpress migration checklist" informational

# Other intents: commercial, transactional, navigational
node src/cli.js "best wordpress hosting" commercial

# Run the tests
npm test
# equivalent: node --test
```

You can also use it as a library:

```js
const { generateBrief, suggestInternalLinks, formatBrief } = require('./src/index');

const brief = generateBrief({ keyword: 'seo basics', intent: 'informational' });
const links = suggestInternalLinks('seo basics', sitemap);
console.log(formatBrief(brief, links));
```

## Architecture

Small, dependency-free CommonJS modules, each easy to explain:

- `src/brief.js` — intent templates (`informational`, `commercial`,
  `transactional`, `navigational`), keyword normalisation, and
  `generateBrief()`, which returns the brief as a plain object.
- `src/internal-links.js` — tokenises the keyword and each sitemap page's
  title + URL, drops stop words, scores by shared meaningful words, and
  returns the top suggestions (ties broken alphabetically by URL, so output
  is deterministic).
- `src/index.js` — public API plus `formatBrief()` for plain-text output.
- `src/cli.js` — takes a keyword and optional intent from the command line
  and scores links against the fake example sitemap.
- `examples/fake-sitemap.json` — invented example pages.
- `test/` — `node:test` + `node:assert/strict` tests, no test framework.

## Next steps

- Accept a real sitemap XML file instead of the fake JSON example.
- Add secondary-keyword and search-question inputs to enrich the outline.
- Export the brief as Markdown for writers.
- Improve scoring with stemming (for example "migrate" vs "migration").

## AI-assisted disclosure

This demo was built with AI assistance (Muse) under my direction, as an
original portfolio project with fake data. Note the tool itself contains no
AI: it is deterministic, rules-based code. I reviewed the code and tests and
can walk through the design in an interview.

## License

MIT — see [LICENSE](LICENSE).
