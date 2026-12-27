// Nunjucks filters/globals shared by the build (Node) and the shared product page (browser).
import { productUrl } from './product-url.js';

export function configureTemplateEnv(env, { base }) {
  const baseNoSlash = base.replace(/\/$/, '');
  const root = baseNoSlash + '/';
  env.addFilter('url', (p) => (p === '/' || p == null ? root : baseNoSlash + (String(p).startsWith('/') ? p : '/' + p)));
  env.addFilter('money', (n) => '¥' + Math.round(Number(n) || 0).toLocaleString('en-US'));
  env.addGlobal('unavailableUrl', root + 'unavailable/');
  env.addGlobal('productUrl', (handle) => productUrl(base, handle));
  return env;
}
