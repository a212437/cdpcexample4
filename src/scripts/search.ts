type PagefindData = {
  url: string;
  excerpt: string;
  meta?: {
    title?: string;
  };
};

type PagefindResult = {
  data: () => Promise<PagefindData>;
};

type PagefindModule = {
  init: () => Promise<void>;
  search: (term: string) => Promise<{ results: PagefindResult[] }>;
};

const form = document.querySelector<HTMLFormElement>('[data-search-form]');
const input = document.querySelector<HTMLInputElement>('[data-search-input]');
const status = document.querySelector<HTMLElement>('[data-search-status]');
const list = document.querySelector<HTMLOListElement>('[data-search-results]');
const empty = document.querySelector<HTMLElement>('[data-search-empty]');

const base = import.meta.env.BASE_URL;
let pagefindPromise: Promise<PagefindModule> | null = null;
let requestId = 0;

function setStatus(message: string) {
  if (status) status.textContent = message;
}

function clearResults() {
  if (list) list.replaceChildren();
  if (empty) empty.hidden = true;
}

function resultUrl(url: string): string {
  if (/^(?:[a-z]+:|\/\/|#)/i.test(url)) return url;
  const baseWithoutSlash = base.replace(/\/$/, '');
  if (url === baseWithoutSlash || url.startsWith(`${baseWithoutSlash}/`)) return url;
  return `${baseWithoutSlash}/${url.replace(/^\.?\//, '')}`;
}

async function loadPagefind(): Promise<PagefindModule> {
  if (!pagefindPromise) {
    const modulePath = `${base}pagefind/pagefind.js`;
    pagefindPromise = import(/* @vite-ignore */ modulePath).then(async (module: PagefindModule) => {
      await module.init();
      return module;
    });
  }
  return pagefindPromise;
}

function renderResults(data: PagefindData[], term: string) {
  if (!list) return;
  clearResults();

  if (data.length === 0) {
    setStatus(`No results for “${term}”. Try a sermon title, a Bible book, or a word like “address”.`);
    if (empty) empty.hidden = false;
    return;
  }

  const fragment = document.createDocumentFragment();
  data.forEach((item) => {
    const entry = document.createElement('li');
    entry.className = 'search-result';

    const heading = document.createElement('h2');
    heading.className = 'search-result__title';
    const link = document.createElement('a');
    link.href = resultUrl(item.url);
    link.textContent = item.meta?.title || 'Untitled page';
    heading.append(link);

    const excerpt = document.createElement('p');
    excerpt.className = 'search-result__excerpt';
    excerpt.innerHTML = item.excerpt;

    entry.append(heading, excerpt);
    fragment.append(entry);
  });

  list.append(fragment);
  setStatus(`${data.length} ${data.length === 1 ? 'result' : 'results'} for “${term}”.`);
}

async function runSearch(query: string) {
  const term = query.trim();
  const currentRequest = ++requestId;

  if (!term) {
    clearResults();
    setStatus('Type a word to search this site.');
    return;
  }

  if (input && input.value !== term) input.value = term;
  setStatus(`Searching for “${term}”…`);
  clearResults();

  try {
    const pagefind = await loadPagefind();
    const search = await pagefind.search(term);
    const selected = search.results.slice(0, 30);
    const data = await Promise.all(selected.map((result) => result.data()));
    if (currentRequest !== requestId) return;
    renderResults(data, term);
  } catch {
    if (currentRequest !== requestId) return;
    setStatus(
      'Search is not available right now. You can still browse the pages linked below.',
    );
  }
}

function updateUrl(term: string) {
  const url = new URL(window.location.href);
  if (term) {
    url.searchParams.set('q', term);
  } else {
    url.searchParams.delete('q');
  }
  window.history.replaceState(null, '', url);
}

if (form && input) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const term = input.value.trim();
    updateUrl(term);
    void runSearch(term);
  });

  const initial = new URLSearchParams(window.location.search).get('q');
  if (initial) {
    input.value = initial;
    void runSearch(initial);
  }
}
