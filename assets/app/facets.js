// 絞り込む filters: the store's facet definitions (copied from theme/raw/newitems.html) and pure
// filtering helpers. Characters and series are metafields on the real store and are not in products.json,
// so they are derived from tags and titles here; the build stores the result on each card.

const SWATCH = '//chiikawamarket.jp/cdn/shop/files/';
export const CHARAS = [
  ['ちいかわ', '01chiikawa.png?v=1740649131'],
  ['ハチワレ', '02hachiware.png?v=1740649153'],
  ['うさぎ', '03usagi.png?v=1740649173'],
  ['モモンガ', '04momonga.png?v=1740649315'],
  ['くりまんじゅう', '05kurimanju.png?v=1740649337'],
  ['ラッコ', '06rakko.png?v=1740649365'],
  ['シーサー', '07sisa.png?v=1740649402'],
  ['古本屋', '08furuhonya.png?v=1740649467'],
  ['あのこ', '09anoko.png?v=1740649506'],
  ['でかつよ', '10dekatsuyo.png?v=1740649592'],
  ['オデ', '11ode-1.png?v=1748860806'],
  ['鎧さん', '13yoroisan.png?v=1740649731'],
  ['カブトムシ', '14kabutomusi.png?v=1740649775'],
  ['ゴブリン', '15goburin.png?v=1740649816'],
  ['星', '16hoshi.png?v=1740649860'],
  ['むちゃうマン', 'white.png?v=1776732059'],
].map(([name, file]) => ({ name, swatch: `${SWATCH}${file}&width=50` }));

// A tag that merely contains these names also counts (e.g. ポシェットの鎧さん).
const CHARA_CONTAINS = new Set(['鎧さん']);

// match: substrings (or RegExps) looked for in the title and in every tag.
export const SERIES = [
  ['ちいかわ パラレルワールド！？', ['パラレルワールド']],
  ['ちいかわベーカリー', ['ちいかわベーカリー']],
  ['ちいかわ寿司', ['ちいかわ寿司']],
  ['ちいかわ シーサー祭り！！！＆シーサーのおみやげやさん', ['シーサー祭り', 'シーサーのおみやげやさん']],
  ['ちいかわラーメン豚', ['ラーメン豚']],
  ['まじかるちいかわ＆超まじかるちいかわ', ['まじかるちいかわ']],
  ['ちいかわレストラン', ['ちいかわレストラン']],
  ['ちいかわ てんし♡あくま', ['てんし♡あくま']],
  ['ちいかわ×サンリオキャラクターズ', ['サンリオキャラクターズ']],
  ['映画ちいかわ', ['映画ちいかわ']],
  ['アニメ『ちいかわ』', ['アニメ『ちいかわ』']],
  ['ちいかわパーク', ['ちいかわパーク']],
  ['ちいかわ×ANA', [/(?<![A-Za-z])ANA(?![A-Za-z])/]], // not BANANA / NAKANAI
  ['ちいかわクリニック', ['ちいかわクリニック']],
].map(([name, match]) => ({ name, match }));

export const TYPE_ORDER = ['ぬいぐるみ', 'マスコット', 'バッグ', 'ポーチ・ケース', 'カードホルダー', 'キーホルダー', 'バッジ', 'お守り', 'ヘアアクセサリー・鏡', 'フィギュア', '収納', '寝具・クッション', 'ウォールインテリア', 'Tシャツ・パーカー', '帽子', '手袋・マフラー', '靴下', 'ルームシューズ', '着ぐるみ', '筆記具', 'メモ・ふせん', 'ステッカー・マステ', 'ペンケース・スタンド', 'ファイル', 'マグネット', 'カレンダー・手帳・ノート', 'バスタオル', 'フェイスタオル', 'ハンドタオル', 'マグカップ・コップ', 'タンブラー・水筒', 'お皿・お椀', 'お箸・スプーン', 'エプロン', 'ふきん・マット', 'スマホケース', 'スマホリング', '充電グッズ', 'コスメ・美容', 'マスク・衛生', 'おもちゃ', 'パズル', '-', 'アクスタ', 'コレクションカード・ブックマーク', 'トレカ'];

export function charasOf(p) {
  const tags = p?.tags ?? [];
  return CHARAS.map((c) => c.name).filter((n) => tags.some((t) => t === n || (CHARA_CONTAINS.has(n) && t.includes(n))));
}

export function seriesOf(p) {
  const hay = [String(p?.title ?? ''), ...(p?.tags ?? [])];
  const hit = (m, h) => (m instanceof RegExp ? m.test(h) : h.includes(m));
  return SERIES.filter((s) => s.match.some((m) => hay.some((h) => hit(m, h)))).map((s) => s.name);
}

// ---- filter state <-> URL (the store's parameter names; values are readable names, not gids) ----

export const PARAMS = {
  avail: 'filter.v.availability',
  chara: 'filter.p.m.custom.SearchChara',
  series: 'filter.p.m.custom.SearchSeries',
  type: 'filter.p.product_type',
  gte: 'filter.v.price.gte',
  lte: 'filter.v.price.lte',
};
const SET_KEYS = ['avail', 'chara', 'series', 'type'];
const CHARA_NAMES = new Set(CHARAS.map((c) => c.name));
const SERIES_NAMES = new Set(SERIES.map((s) => s.name));
const VALID = {
  avail: (v) => v === '1' || v === '0',
  chara: (v) => CHARA_NAMES.has(v),
  series: (v) => SERIES_NAMES.has(v),
  type: (v) => v !== '',
};

// Accepts what people type: full-width digits (IME), thousands separators, a currency sign.
export function parsePrice(v) {
  const s = String(v ?? '').normalize('NFKC').replace(/[,\s¥$€£₩₫]/g, '');
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  return Number(s);
}

export function parseFilters(params) {
  const f = { gte: parsePrice(params.get(PARAMS.gte)), lte: parsePrice(params.get(PARAMS.lte)) };
  for (const k of SET_KEYS) f[k] = new Set(params.getAll(PARAMS[k]).filter(VALID[k]));
  return { avail: f.avail, chara: f.chara, series: f.series, type: f.type, gte: f.gte, lte: f.lte };
}

export function writeFilters(params, f) {
  const out = new URLSearchParams(params);
  for (const p of Object.values(PARAMS)) out.delete(p);
  for (const k of SET_KEYS) for (const v of f[k] ?? []) out.append(PARAMS[k], v);
  if (f.gte !== null && f.gte !== undefined) out.set(PARAMS.gte, String(f.gte));
  if (f.lte !== null && f.lte !== undefined) out.set(PARAMS.lte, String(f.lte));
  return out;
}

export const hasFilters = (f) => SET_KEYS.some((k) => f[k].size > 0) || f.gte !== null || f.lte !== null;

// ---- matching ----

const inStock = (c) => !!c.available && !c.removed;
const VALUES = {
  avail: (c) => [inStock(c) ? '1' : '0'],
  chara: (c) => c.chara ?? [],
  series: (c) => c.series ?? [],
  type: (c) => (c.productType ? [c.productType] : []),
};

// Does card c pass every group except `skip`? (Within a group: any selected value; across groups: all.)
function passes(c, f, toPrice, skip) {
  for (const k of SET_KEYS) {
    if (k === skip || f[k].size === 0) continue;
    if (!VALUES[k](c).some((v) => f[k].has(v))) return false;
  }
  if (skip !== 'price' && (f.gte !== null || f.lte !== null)) {
    const price = c.priceJpy === null || c.priceJpy === undefined ? null : toPrice(c.priceJpy);
    if (price === null) return false;
    if (f.gte !== null && price < f.gte) return false;
    if (f.lte !== null && price > f.lte) return false;
  }
  return true;
}

export function applyFilters(cards, f, { toPrice }) {
  if (!hasFilters(f)) return cards;
  return cards.filter((c) => passes(c, f, toPrice, null));
}

const AVAIL_LABELS = { 1: '在庫あり', 0: '在庫切れ' };
const GROUP_LABELS = { avail: '在庫状況', chara: 'キャラクター', series: 'シリーズ', type: 'カテゴリ', price: '価格' };
const TYPE_RANK = new Map(TYPE_ORDER.map((t, i) => [t, i]));

// Facet groups for the sidebar. Each option's count = cards passing every other group + this value
// (Shopify-style). Options with 0 are dropped unless checked; groups left empty are dropped.
export function facetGroups(cards, f, { toPrice }) {
  const groups = [];
  for (const key of SET_KEYS) {
    const counts = new Map();
    for (const c of cards) {
      if (!passes(c, f, toPrice, key)) continue;
      for (const v of VALUES[key](c)) counts.set(v, (counts.get(v) ?? 0) + 1);
    }
    for (const v of f[key]) if (!counts.has(v)) counts.set(v, 0);
    let values;
    if (key === 'avail') values = ['1', '0'];
    else if (key === 'chara') values = CHARAS.map((c) => c.name);
    else if (key === 'series') values = SERIES.map((s) => s.name);
    else {
      values = [...counts.keys()].sort((a, b) => (TYPE_RANK.get(a) ?? Infinity) - (TYPE_RANK.get(b) ?? Infinity) || a.localeCompare(b, 'ja'));
    }
    const options = values
      .filter((v) => (counts.get(v) ?? 0) > 0 || f[key].has(v))
      .map((v) => {
        const o = { value: v, label: key === 'avail' ? AVAIL_LABELS[v] : v, count: counts.get(v) ?? 0, checked: f[key].has(v) };
        if (key === 'chara') o.swatch = CHARAS.find((c) => c.name === v).swatch;
        return o;
      });
    if (options.length) groups.push({ key, param: PARAMS[key], label: GROUP_LABELS[key], options });
  }
  let max = 0;
  for (const c of cards) {
    if (c.priceJpy === null || c.priceJpy === undefined || !passes(c, f, toPrice, 'price')) continue;
    max = Math.max(max, toPrice(c.priceJpy));
  }
  if (max > 0 || f.gte !== null || f.lte !== null) {
    groups.push({ key: 'price', param: PARAMS.gte, label: GROUP_LABELS.price, options: [], max: Math.ceil(max), gte: f.gte, lte: f.lte });
  }
  return groups;
}
