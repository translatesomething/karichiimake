// Shared product page (products/?h=<handle>): loads the product's data file and renders the product body
// (partials/product-main.njk, precompiled at build for the nunjucks-slim runtime) into [data-cmm-product-shell].
import { configureTemplateEnv } from '../template-env.js';
import { bucketOf, handleFromSearch } from '../product-url.js';
import { timeoutSignal } from '../timeout-signal.js';

// The runtime (assets/app/vendor/nunjucks-slim.min.js) and the precompiled templates
// (assets/app/templates/product-main.js) are classic scripts on the page, loaded before the boot module.
export function browserTemplateEnv({ base }) {
  const { nunjucks, nunjucksPrecompiled } = globalThis;
  const env = new nunjucks.Environment(new nunjucks.PrecompiledLoader(nunjucksPrecompiled), { autoescape: true });
  return configureTemplateEnv(env, { base });
}

const FETCH_TIMEOUT_MS = 15000;

// A stalled request ends in a TimeoutError, which the caller turns into the not-found message.
async function getJson(fetchImpl, url) {
  const res = await fetchImpl(url, { signal: timeoutSignal(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

function showNotFound(shell, { base, strings }) {
  shell.innerHTML = '<section class="shopify-section section"><div class="template-404 page-width page-margin center"><p class="h2"></p><a class="button"></a></div></section>';
  shell.querySelector('p').textContent = strings['product.notFound'];
  const back = shell.querySelector('a');
  back.setAttribute('href', base);
  back.textContent = strings['product.backHome'];
}

// Renders the product named by ?h= and returns its data; a missing h, an unknown handle or a failed
// fetch/render shows the not-found message instead and returns null (never throws).
export async function renderProductPage(root, {
  base, strings, env, fetchImpl = globalThis.fetch?.bind(globalThis), search = globalThis.location?.search ?? '',
}) {
  const shell = root.querySelector('[data-cmm-product-shell]');
  if (!shell) return null;
  try {
    const handle = handleFromSearch(search);
    if (!handle) {
      showNotFound(shell, { base, strings });
      return null;
    }
    const [bucket, collectionByTitle] = await Promise.all([
      getJson(fetchImpl, `${base}data/products/${bucketOf(handle)}.json`),
      getJson(fetchImpl, `${base}data/tag-collections.json`),
    ]);
    const product = bucket && typeof bucket === 'object' && Object.prototype.hasOwnProperty.call(bucket, handle) ? bucket[handle] : null;
    if (!product) {
      showNotFound(shell, { base, strings });
      return null;
    }
    const site = JSON.parse(root.querySelector('#cmm-site-json').textContent);
    const html = (env ?? browserTemplateEnv({ base })).render('partials/product-main.njk', { product, site, strings, collectionByTitle });
    shell.innerHTML = html;
    // Same title format as layout.njk.
    root.title = product.title && product.title !== site.name ? `${product.title} | ${site.name}` : site.name;
    root.querySelector('[data-cmm-recent]')?.setAttribute('data-product-handle', product.handle);
    return product;
  } catch (err) {
    console.error('[product-page] could not render the product', err);
    showNotFound(shell, { base, strings });
    return null;
  }
}
