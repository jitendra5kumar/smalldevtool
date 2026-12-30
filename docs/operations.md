# Operations

There is no admin area. Everything here runs by itself or as a command. Settings are listed in [.env.example](../.env.example).

## Sitemaps and robots.txt

`/sitemap.xml` is an index of `/sitemaps/{pages,tools,categories,guides,articles,images,languages}.xml`. Files without URLs are left out of the index: `articles` fills when the content engine publishes, `languages` when a real translation exists.

Tools, categories and guides are found automatically. The date of a page changes only when its content does: run `npm run lastmod` after editing content and commit `apps/web/lib/contentDates.json`.

`npm run check:site` tests the live site: sitemaps, robots.txt, every listed page, links, images and 404s. Add an address to test another server: `npm run check:site http://localhost:3000`. GitHub Actions runs it daily.

## Content engine

It finds topics from official feeds and from tools without a guide, writes one draft, and checks facts, sources, length and overlap with existing text.

| Command | What it does |
|---|---|
| `npm run content topics` | Show topics, write nothing |
| `npm run content run` | Write and check one draft |
| `npm run content list` | Drafts and what has to be checked |
| `npm run content show <slug>` | Read a draft |
| `npm run content publish <slug>` | Publish. Add `-- --verified-by "Name"` when a check asks for a person |
| `npm run content unpublish <slug>` | Take a post offline |

Drafts stay private. `CONTENT_AUTO_PUBLISH=true` publishes drafts that pass without a remark. Medical, financial, legal and government topics always wait for a person.

For weekly drafts, add the GitHub secrets `MONGO_URL`, `OPENAI_API_KEY` and `REVALIDATE_TOKEN`, then set the repository variable `CONTENT_ENGINE` to `on`. The database must accept connections from GitHub.

## Backups

`MONGO_URL="..." infra/backup-mongo.sh /path/to/backups` saves a compressed copy and deletes copies older than 14 days (`KEEP_DAYS`). Run it daily with cron on a server you control. Do not store backups in GitHub: the repository is public.

## Translations

`apps/web/lib/i18n.ts` lists the prepared languages (en, hi, es, fr, de, pt). Only English is live. `hreflang` and `languages.xml` appear only for pages with a real translation.
