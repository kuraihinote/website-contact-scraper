// Run the Website Contact Scraper on Apify and print the results.
//
//   npm install
//   APIFY_TOKEN=... node run_actor.mjs
//
// Actor: https://apify.com/viable_crewel/website-contact-scraper
import { ApifyClient } from 'apify-client';
import { writeFileSync } from 'node:fs';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "startUrls": [
        "stripe.com",
        "atlassian.com",
        "mozilla.org"
    ]
};

const run = await client.actor('viable_crewel/website-contact-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`Got ${items.length} records`);

for (const item of items.slice(0, 10)) {
    console.log(item.domain, '|', item.emails, '|', item.phones, '|', String(item.linkedin ?? '').slice(0, 60));
}

writeFileSync('results.json', JSON.stringify(items, null, 2));
console.log('Saved results.json');
