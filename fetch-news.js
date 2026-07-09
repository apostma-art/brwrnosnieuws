const fs = require('fs/promises');

const FEED_URL = 'https://feeds.nos.nl/nosnieuwsalgemeen';
const OUTPUT_FILE = 'news.json';
const MAX_ITEMS = 20;

function decodeEntities(text = '') {
  return text
    .replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .trim();
}

function getTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeEntities(match[1]) : '';
}

function parseItems(xml) {
  const itemBlocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  return itemBlocks.slice(0, MAX_ITEMS).map(block => ({
    title: getTag(block, 'title'),
    link: getTag(block, 'link'),
    pubDate: getTag(block, 'pubDate'),
    guid: getTag(block, 'guid')
  })).filter(item => item.title);
}

async function main() {
  const response = await fetch(FEED_URL, {
    headers: {
      'User-Agent': 'NOS Headlines Dashboard GitHub Action'
    }
  });

  if (!response.ok) {
    throw new Error(`NOS feed ophalen mislukt: HTTP ${response.status}`);
  }

  const xml = await response.text();
  const items = parseItems(xml);

  if (!items.length) {
    throw new Error('Geen nieuwsitems gevonden in NOS-feed');
  }

  const output = {
    source: FEED_URL,
    generatedAt: new Date().toISOString(),
    items
  };

  await fs.writeFile(OUTPUT_FILE, JSON.stringify(output, null, 2) + '\n', 'utf8');
  console.log(`Geschreven: ${OUTPUT_FILE} met ${items.length} items`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
