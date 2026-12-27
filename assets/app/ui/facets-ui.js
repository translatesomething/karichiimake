// 絞り込む markup, copied from the store's facets (theme/raw/newitems.html) so the theme CSS styles it:
// desktop = #FacetsWrapperDesktop contents, mobile = submenus inside the 絞り込みと並び替え drawer.
// Inputs carry the store's parameter names; listing.js reads them back (data-cmm-* hooks).
import { escapeHtml as esc } from './card.js';

const SHOW = 10;
const BOX = '<svg width="16px" height="16px" viewBox="0 0 16 16"><rect width="16" height="16" fill="none" stroke="currentColor"></rect></svg>';
const CHECK = '<span class="svg-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" class="icon icon-checkmark" viewBox="0 0 12 9"><path fill="currentColor" fill-rule="evenodd" d="M11.35.643a.5.5 0 0 1 .006.707l-6.77 6.886a.5.5 0 0 1-.719-.006L.638 4.845a.5.5 0 1 1 .724-.69l2.872 3.011 6.41-6.517a.5.5 0 0 1 .707-.006z" clip-rule="evenodd"></path></svg></span>';
const CARET = '<svg class="icon icon-caret" viewBox="0 0 10 6"><path fill="currentColor" fill-rule="evenodd" d="M9.354.646a.5.5 0 0 0-.708 0L5 4.293 1.354.646a.5.5 0 0 0-.708.708l4 4a.5.5 0 0 0 .708 0l4-4a.5.5 0 0 0 0-.708" clip-rule="evenodd"></path></svg>';
const ARROW = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" class="icon icon-arrow" viewBox="0 0 14 10"><path fill="currentColor" fill-rule="evenodd" d="M8.537.808a.5.5 0 0 1 .817-.162l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 1 1-.708-.708L11.793 5.5H1a.5.5 0 0 1 0-1h10.793L8.646 1.354a.5.5 0 0 1-.109-.546" clip-rule="evenodd"></path></svg>';
const CLOSE = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" class="icon icon-close" viewBox="0 0 18 17"><path fill="currentColor" d="M.865 15.978a.5.5 0 0 0 .707.707l7.433-7.431 7.579 7.282a.501.501 0 0 0 .846-.37.5.5 0 0 0-.153-.351L9.712 8.546l7.417-7.416a.5.5 0 1 0-.707-.708L8.991 7.853 1.413.573a.5.5 0 1 0-.693.72l7.563 7.268z"></path></svg>';

const num = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const text = (o) => `<span class="facet-checkbox__text-label">${esc(o.label)}</span> (${o.count}) `;
const hidden = (o) => `<span class="visually-hidden">${esc(o.label)} (${o.count}商品) </span>`;
const checked = (o) => (o.checked ? ' checked' : '');
const selectedCount = (g) => (g.key === 'price' ? (g.gte !== null || g.lte !== null ? 1 : 0) : g.options.filter((o) => o.checked).length);

function optionHtml(g, o, i, mobile) {
  const id = esc(`Filter-${g.param}-${mobile ? 'mobile-' : ''}${i + 1}`);
  const more = !mobile && i >= SHOW ? ' show-more-item hidden' : '';
  const input = (cls) => `<input type="checkbox" name="${esc(g.param)}" value="${esc(o.value)}" id="${id}"${cls}${checked(o)}${o.count === 0 && !o.checked ? ' disabled' : ''}>`;
  if (o.swatch) {
    const style = `--swatch--background: url(${o.swatch}); --swatch-focal-point: 50.0% 50.0%;`;
    return `<li class="${mobile ? 'mobile-facets__item list-menu__item' : `list-menu__item facets__item${more}`}"><div class="facets__label ${mobile ? 'mobile-facets__label' : 'facet-checkbox'}"><div class="swatch-input-wrapper">${input(' class="swatch-input__input"')}<label for="${id}" class="swatch-input__label"><span class="swatch" style="${esc(style)}"></span><span class="facet-checkbox__text"${mobile ? '' : ' aria-hidden="true"'}>${text(o)}</span>${hidden(o)}</label></div></div></li>`;
  }
  if (mobile) {
    return `<li class="mobile-facets__item list-menu__item"><label for="${id}" class="facets__label mobile-facets__label">${input(' class="mobile-facets__checkbox"')}<span class="mobile-facets__highlight"></span>${BOX} ${CHECK}<span class="facet-checkbox__text">${text(o)}</span>${hidden(o)}</label></li>`;
  }
  return `<li class="list-menu__item facets__item${more}"><label for="${id}" class="facets__label facet-checkbox">${input('')}${BOX} ${CHECK}<span class="facet-checkbox__text" aria-hidden="true">${text(o)}</span>${hidden(o)}</label></li>`;
}

function listHtml(g, mobile) {
  const swatch = g.options.some((o) => o.swatch);
  const cls = mobile ? 'mobile-facets__list' : 'facets__list--vertical';
  return `<ul class="facets-layout facets-layout-list facets-layout-list--${swatch ? 'swatch' : 'text'} ${cls} list-unstyled">${g.options.map((o, i) => optionHtml(g, o, i, mobile)).join('')}</ul>`;
}

function priceHtml(g, { currencySymbol }, mobile) {
  const sym = esc(currencySymbol);
  const max = num(g.max);
  const field = (which, label, value, placeholder) => {
    const id = `${mobile ? 'Mobile-' : ''}Filter-価格-${which.toUpperCase()}`;
    return `<div class="field"><input class="field__input" name="filter.v.price.${which}" id="${id}" type="text" inputmode="decimal" placeholder="${placeholder}" value="${value === null ? '' : esc(value)}" data-cmm-price><label class="field__label" for="${id}">${label}</label></div>`;
  };
  return `<price-range class="facets__price"><span class="field-currency">${sym}</span>${field('gte', 'から', g.gte, '0')}${mobile ? `<span class="field-currency">${sym}</span>` : ''}${field('lte', 'まで', g.lte, max)}</price-range>`;
}

const maxLine = (g, { currencySymbol }) => `最高価格は${esc(currencySymbol)}${num(g.max)}です`;

function activeHtml(groups, opts) {
  const chips = [];
  const chip = (key, label) => `<facet-remove class="active-facets__button-wrapper"><a href="#" class="active-facets__button active-facets__button--light" data-cmm-facet-remove="${esc(key)}"><span class="active-facets__button-inner button button--tertiary">${esc(label)} <span class="svg-wrapper">${CLOSE}</span><span class="visually-hidden">フィルターを削除</span></span></a></facet-remove>`;
  for (const g of groups) {
    if (g.key === 'price') {
      if (g.gte !== null || g.lte !== null) chips.push(chip('filter.v.price', `${opts.currencySymbol}${num(g.gte ?? 0)}-${opts.currencySymbol}${num(g.lte ?? g.max)}`));
    } else {
      for (const o of g.options) if (o.checked) chips.push(chip(`${g.param}=${o.value}`, `${g.label}: ${o.label}`));
    }
  }
  const head = '<h2 class="facets__heading facets__heading--vertical caption-large text-body" id="verticalTitle" tabindex="-1">絞り込み: </h2>';
  const clear = chips.length ? `<facet-remove class="active-facets__button-wrapper"><a href="#" class="active-facets__button-remove underlined-link" data-cmm-facet-clear><span>すべてを削除する</span></a></facet-remove>` : '';
  return `<div class="active-facets active-facets-desktop"><div class="active-facets-vertical-filter">${head}${clear}</div>${chips.join('')}</div>`;
}

export function facetsDesktopHtml(groups, f, opts) {
  const body = groups.map((g, i) => {
    const n = selectedCount(g);
    const open = g.key === 'avail' || n > 0 ? ' open' : '';
    const summary = `<summary class="facets__summary caption-large focus-offset"><span><span class="facets__summary-label">${esc(g.label)} <span class="facets__selected${n ? '' : ' hidden'}"> (${n})</span></span>${CARET}</span></summary>`;
    const inner = g.key === 'price'
      ? `<div class="facets__display-vertical"><div class="facets__header-vertical"><span class="facets__selected">${maxLine(g, opts)}</span></div>${priceHtml(g, opts, false)}</div>`
      : `<div class="parent-display facets__display-vertical"><fieldset class="facets-wrap parent-wrap facets-wrap-vertical"><legend class="visually-hidden">${esc(g.label)}</legend>${listHtml(g, false)}</fieldset>${g.options.length > SHOW ? '<show-more-button><button class="button-show-more link underlined-link" type="button" data-cmm-show-more><span class="label-show-more label-text"><span aria-hidden="true">+ </span>さらに表示する</span><span class="label-show-less label-text hidden"><span aria-hidden="true">- </span>表示を減らす</span></button></show-more-button>' : ''}</div>`;
    return `<details class="facets__disclosure-vertical js-filter" data-index="${i + 1}" data-cmm-facet-group="${esc(g.key)}"${open}>${summary}${inner}</details>`;
  }).join('');
  return activeHtml(groups, opts) + body;
}

export function facetsMobileHtml(groups, f, opts) {
  return groups.map((g, i) => {
    const clearKey = g.key === 'price' ? 'filter.v.price' : g.param;
    const footer = `<div class="mobile-facets__footer gradient"><facet-remove class="mobile-facets__clear-wrapper"><a href="#" class="mobile-facets__clear underlined-link" role="button" data-cmm-facet-clear-group="${esc(clearKey)}">クリア</a></facet-remove><button type="button" class="button button--primary" data-cmm-facet-apply>適用</button></div>`;
    const inner = g.key === 'price'
      ? `<p class="mobile-facets__info">${maxLine(g, opts)}</p>${priceHtml(g, opts, true)}`
      : listHtml(g, true);
    return `<details class="mobile-facets__details js-filter" data-index="mobile-${i + 1}" data-cmm-facet-group="${esc(g.key)}"><summary class="mobile-facets__summary focus-inset"><span><span>${esc(g.label)}</span><span class="mobile-facets__arrow">${CARET}</span></span></summary><div class="mobile-facets__submenu gradient"><button class="mobile-facets__close-button link link--text focus-inset" type="button" data-cmm-facet-back>${ARROW} <span>${esc(g.label)}</span></button>${inner}${footer}</div></details>`;
  }).join('');
}
