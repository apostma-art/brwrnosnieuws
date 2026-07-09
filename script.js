const NEWS_FILE = './news.json';
const MAX_ITEMS = 10;
const PAGE_REFRESH_MINUTES = 5;

const newsEl = document.getElementById('news');
const updatedEl = document.getElementById('updated');

function formatTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString('nl-NL', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatDateTime(value) {
  if (!value) return 'Onbekend';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Onbekend';
  return date.toLocaleString('nl-NL', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text || '';
  return div.innerHTML;
}

async function loadNews() {
  try {
    const response = await fetch(`${NEWS_FILE}?t=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items.slice(0, MAX_ITEMS) : [];

    if (!items.length) throw new Error('Geen nieuwsitems gevonden');

    updatedEl.textContent = `Laatst bijgewerkt: ${formatDateTime(data.generatedAt)}`;

    newsEl.innerHTML = items.map(item => `
      <article class="news-item">
        <div class="news-time">${escapeHtml(formatTime(item.pubDate))}</div>
        <div class="news-title">${escapeHtml(item.title)}</div>
      </article>
    `).join('');
  } catch (error) {
    updatedEl.textContent = 'Nieuws niet beschikbaar';
    newsEl.innerHTML = `
      <div class="error">
        Nieuws kon niet worden geladen. Controleer of <strong>news.json</strong> bestaat en of GitHub Actions is uitgevoerd.
      </div>
    `;
    console.error(error);
  }
}

loadNews();
setInterval(loadNews, PAGE_REFRESH_MINUTES * 60 * 1000);
