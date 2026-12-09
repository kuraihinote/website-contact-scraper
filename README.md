# Website Contact Scraper — Python & Node.js examples

Get emails, phone numbers and social profiles (LinkedIn, Facebook, Instagram, X, YouTube, TikTok and more) from any list of company websites, one clean row per website — as JSON, CSV or Excel — by calling the **[Website Contact Scraper](https://apify.com/viable_crewel/website-contact-scraper)** on Apify from your own code.

This repository contains ready-to-run **Python** and **Node.js** examples. The scraper itself runs in the Apify cloud: no browser, proxies or servers to manage on your side.

[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-blue)](https://apify.com/viable_crewel/website-contact-scraper)

## What you can do with it

- Enrich a lead list of company domains
- Find a company's contact email from its website
- Collect social profiles for outreach
- Clean up CRM records

## Quick start (no code)

1. Open the Actor: **https://apify.com/viable_crewel/website-contact-scraper**
2. Click **Try for free** — the input is prefilled, so one click on **Start** shows real results in seconds.
3. Export the results as CSV, Excel or JSON.

## Quick start (code)

Get your API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).

**Python** ([examples/python/run_actor.py](examples/python/run_actor.py))

```bash
cd examples/python
pip install -r requirements.txt
export APIFY_TOKEN=your_token   # Windows PowerShell: $env:APIFY_TOKEN="your_token"
python run_actor.py
```

**Node.js** ([examples/node/run_actor.mjs](examples/node/run_actor.mjs))

```bash
cd examples/node
npm install
export APIFY_TOKEN=your_token
node run_actor.mjs
```

**cURL** — run and get the results as CSV in one request:

```bash
curl -X POST "https://api.apify.com/v2/acts/viable_crewel~website-contact-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN&format=csv" \
  -H "Content-Type: application/json" \
  -d '{"startUrls": ["stripe.com", "atlassian.com", "mozilla.org"]}'
```

## Example input

```json
{
    "startUrls": [
        "stripe.com",
        "atlassian.com",
        "mozilla.org"
    ]
}
```

## Input reference

| Field | Type | Description |
|---|---|---|
| `startUrls` | array | Company websites to check, one per line: domains (acme.com) or full URLs (https://acme.com/en). Use "Bulk edit" to paste a whole list. Each website is checked o… |
| `maxPagesPerWebsite` | integer | How many pages to read on each website, including the home page. The Actor reads the most promising pages first: contact, impressum/imprint, about, team. 5 find… |
| `saveWebsitesWithoutContacts` | boolean | By default only websites where at least one email, phone number or social profile was found are saved (and charged). Turn this on to get a row for every website… |
| `maxConcurrency` | integer | How many websites are checked at the same time. |

## Example output (one record)

```json
{
  "website": "https://apify.com/",
  "domain": "apify.com",
  "companyName": "Apify",
  "emails": [
    "hello@apify.com"
  ],
  "phones": [
    "+17183565168"
  ],
  "linkedin": [
    "https://www.linkedin.com/company/apify"
  ],
  "twitter": [
    "https://x.com/apify"
  ],
  "github": [
    "https://github.com/apify"
  ],
  "contactPageUrl": "https://apify.com/contact",
  "address": "Na Příkopě 959/27, 11000, Prague, CZ",
  "pagesCrawled": 4,
  "scrapedAt": "2026-12-08T10:00:00Z"
}
```

## n8n workflow

Ready-to-import n8n workflow using the official Apify node (`@apify/n8n-nodes-apify`):

- [Website contacts (emails, phones, socials) to Google Sheets](workflows/n8n/website-contacts-to-google-sheets.json)

In n8n: **Workflows > Import from file**, add your Apify API credential, then follow the sticky note. No keys are stored in the file.

## Make scenario

Make blueprint (Apify "Watch Actor Runs" > "Get Dataset Items" > Google Sheets "Add a Row"):

- [website-contact-scraper.blueprint.json](workflows/make/website-contact-scraper.blueprint.json)

In Make: create a scenario, then **... > Import Blueprint**, pick the file, connect your own Apify and Google accounts and choose the sheet. No keys are stored in the file.

## Pricing

Pay per result: **$2.00 per 1,000 websites with contacts found**, plus a tiny start fee. No subscription; failed sources cost nothing. New Apify accounts get free monthly credit to try it.

## More

- Full documentation and live runs: **https://apify.com/viable_crewel/website-contact-scraper**
- Works with n8n, Make, Zapier, Google Sheets, webhooks and the Apify MCP server for AI agents.
- Issues with the scraper itself: open an issue on the [Actor page](https://apify.com/viable_crewel/website-contact-scraper/issues).

## License

The example code in this repository is MIT licensed.
