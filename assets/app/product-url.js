// Link form of the single shared product page (products/?h=<handle>) and the
// product -> data-file bucket hash. Usable in Node and in the browser.

export const PRODUCT_BUCKETS = 128;

// FNV-1a 32-bit over the UTF-8 bytes, then an fmix32 avalanche (plain FNV-1a
// distributes JAN-code handles very unevenly).
export function bucketOf(handle) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(handle)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0; h ^= h >>> 16;
  return (h >>> 0) % PRODUCT_BUCKETS;
}

export function productUrl(base, handle) {
  const b = base.endsWith('/') ? base : base + '/';
  return `${b}products/?h=${encodeURIComponent(handle)}`;
}

export function handleFromSearch(search) {
  return new URLSearchParams(search).get('h') || null;
}
