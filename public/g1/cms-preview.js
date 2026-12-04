'use strict';

const g1CmsProduct = 'https://dreametech.com.vn/products/robot-hut-bui-hieu-dreame-model-x50-ultra-mau-den';

const g1CmsTabs = [
  ['1', 'Tổng quan', 'Overview', '1.1'],
  ['2', 'Vượt chướng ngại vật', 'Clear reaches', '2.1'],
  ['3', 'Làm sạch mạnh mẽ', 'Powerful cleaning', '3.1'],
  ['4', 'Trạm sạc đa năng', 'PowerDock', '4.1'],
  ['5', 'Thông minh', 'Intelligence', '5.1'],
  ['6', 'Phụ kiện & Thông số', 'Package list & specs', '6.1'],
  ['reviews', 'Đánh giá', 'Reviews', 'Reviews'],
];

const g1EditorSections = {
  buy: 'Thông tin sản phẩm Dreame',
  menu: 'Menu sản phẩm',
  1: '1. Tổng quan',
  2: '2. Vượt chướng ngại vật',
  3: '3. Làm sạch mạnh mẽ',
  4: '4. Trạm sạc đa năng',
  5: '5. Thông minh',
  6: '6. Phụ kiện & Thông số',
  reviews: 'Đánh giá khách hàng',
};

// Exact Meowcart color schemes on live dreametech.com.vn Flagship template:
// - Light white (.g3-light-panel): Buy, 6.1, 6.2, 6.3, 6.5, Reviews
// - Light grey (.g3-light-panel.g1-cms-light-grey): 5.3 – 5.9
// - Dark (#0e0e0e): 1.1 – 5.2, and 6.4 (color-inverse)
const g1CmsLightGreyIds = new Set(['5.3', '5.4', '5.5', '5.6', '5.7', '5.8', '5.9']);
const g1CmsLightWhiteIds = new Set(['Buy', '6.1', '6.2', '6.3', '6.5', 'Reviews']);

function g1CmsId(block) {
  return 'g1-' + String(block.id).toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function g1Bi(en, vi, tag, className) {
  const node = g1Node(tag || 'span', handbookLanguage.current() === 'vi' ? vi : en, className || '');
  node.translate = false;
  node.dataset.g1En = en;
  node.dataset.g1Vi = vi;
  return node;
}

function g1Live(text, tag, className) {
  const node = g1Node(tag || 'p', text, className || '');
  node.translate = false;
  return node;
}

function g1Field(node, code) {
  if (node && code) node.dataset.g3Field = code;
  return node;
}

function g1CmsLang() {
  return handbookLanguage.current() === 'vi' ? 'vi' : 'en';
}

function g1CmsPick(block, key) {
  return block[key + (g1CmsLang() === 'vi' ? 'Vi' : 'En')] || block[key + 'En'] || '';
}

function g1RefreshCmsLanguage() {
  const vi = g1CmsLang() === 'vi';
  for (const node of document.querySelectorAll('[data-g1-en]')) {
    node.textContent = vi ? node.dataset.g1Vi : node.dataset.g1En;
  }
}

function g1CmsAsset(index) {
  const [group, slot] = String(index).split('-');
  return (g1Media[group] || [])[Number(slot)];
}

function g1CmsRatio(size) {
  if (!size || size === '—') return '';
  const parts = size.split('×').map(part => parseInt(part, 10));
  if (parts.length < 2 || parts.some(part => !part)) return '';
  return parts[0] + '/' + parts[1];
}

function g1CmsPicture(asset, slotId, desktop, mobile) {
  if (!asset) return g1Node('div', '', 'g3-media');
  const media = g1MediaElement(asset, slotId);
  media.classList.add('g1-frame');
  const desk = g1CmsRatio(desktop);
  const mob = g1CmsRatio(mobile);
  if (desk) media.style.setProperty('--g1-us-desktop-ratio', desk);
  if (mob) media.style.setProperty('--g1-us-mobile-ratio', mob);
  return media;
}

function g1CmsBlock(block) {
  const section = g1Node('section', '', 'g3 g3-section g1-block');
  section.id = g1CmsId(block);
  if (block.layout === 'hero') section.className = 'g3 g3-hero g1-block g1-cms-hero';
  if (g1CmsLightWhiteIds.has(block.id)) {
    section.classList.add('g3-light-panel');
  } else if (g1CmsLightGreyIds.has(block.id)) {
    section.classList.add('g3-light-panel', 'g1-cms-light-grey');
  }
  return section;
}

function g1CmsBuy(block) {
  const section = g1CmsBlock(block);
  section.classList.add('guide-buybox');
  const inner = g1Node('div', '', 'g3-wrap guide-buybox__inner');
  const column = g1Node('div', '', 'guide-gallery-column');
  column.append(g1Bi(
    'Dreame › Pet Homes › Dreame X50 Ultra Robot Vacuum & Mop',
    'Dreame › Nhà có thú cưng › Robot hút bụi lau sàn chuyên dụng Dreame X50 Ultra',
    'p',
    'g1-crumb',
  ));
  const gallery = g1Switcher((g1Media[2] || []).slice(0, 6).map((asset, index) => ({
    asset, label: asset.label, index,
  })), 'buy', true);
  gallery.id = 'g1-buy-gallery';
  column.append(gallery);

  const buy = g1Node('div', '', 'g1-buy');
  buy.append(g1Field(g1Bi(
    'Dreame X50 Ultra Robot Vacuum & Mop (VN Flagship)',
    'Robot hút bụi lau sàn chuyên dụng Dreame X50 Ultra',
    'h1',
  ), 'title'));

  const rating = g1Node('p', '', 'g1-buy__rating');
  rating.append(g1Live('★★★★★ ', 'span'), g1Bi('Write a review', 'Viết đánh giá', 'span'));
  buy.append(rating);

  const price = g1Field(g1Node('p', '', 'g1-buy__price'), 'price');
  price.append(
    g1Live('21.990.000đ', 'span'),
    g1Live('39.990.000đ', 's'),
    g1Bi('45% OFF', 'Giảm 45%', 'span', 'g1-buy__off'),
  );
  buy.append(price);

  const gift = g1Field(g1Node('div', '', 'g1-cms-gift'), 'gift');
  gift.append(
    g1Live('Buy 1, get a free gift!', 'p'),
    g1Live('[HÀNG TẶNG] Nước lau sàn chuyên dụng Dreame', 'p'),
    g1Live('Free · 3.990.000đ', 'p'),
  );
  buy.append(gift);

  const bogo = g1Field(g1Live('Buy 1, get 1 — DealEasy BOGO', 'p', 'g1-cms-app'), 'bogo');
  buy.append(bogo);

  const notice = g1Field(g1Bi(
    'Notice is hidden on X50 because [PDP] Lưu ý (custom.pdp_notice) is empty.',
    'Lưu ý đang ẩn trên X50 vì [PDP] Lưu ý (custom.pdp_notice) trống.',
    'p',
    'g1-cms-muted',
  ), 'pdp_notice');
  buy.append(notice);

  buy.append(g1Field(g1Bi('Color: Black', 'Màu: Đen', 'h2', 'g1-buy__label'), 'option'));
  const swatches = g1Node('div', '', 'g1-cms-swatches');
  (g1Media[2] || []).slice(0, 2).forEach((asset, index) => {
    const button = g1Node('button', '', 'g1-cms-swatch');
    button.type = 'button';
    button.append(g1CmsPicture(asset, 'buy-swatch-' + index, '80 × 80', '80 × 80'));
    button.setAttribute('aria-pressed', String(index === 0));
    button.setAttribute('aria-label', index === 0 ? 'Trắng' : 'Đen');
    button.addEventListener('click', () => {
      swatches.querySelectorAll('.g1-cms-swatch').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    });
    swatches.append(button);
  });
  buy.append(swatches);

  const compWrap = g1Field(g1Node('div', '', 'g1-cms-comp'), 'complementary');
  compWrap.append(
    g1Bi('Frequently bought together', 'Thường được mua cùng', 'h2', 'g1-buy__label'),
    g1Live('Nước lau sàn chuyên dụng Dreame · 258.300đ', 'p'),
    g1Bi(
      'Up to 4 Shopify Search & Discovery complementary products (not custom.pdp_accessories).',
      'Tối đa 4 sản phẩm bổ trợ từ Shopify Search & Discovery (không dùng custom.pdp_accessories).',
      'p',
      'g1-cms-muted',
    ),
  );
  buy.append(compWrap);

  const actions = g1Node('div', '', 'g1-buy__actions');
  actions.append(
    g1Bi('ADD TO CART', 'THÊM VÀO GIỎ', 'span', 'g1-btn'),
    g1Bi('BUY NOW', 'MUA NGAY', 'span', 'g1-btn g1-btn--solid'),
  );
  buy.append(actions);

  const services = g1Node('ul', '', 'g1-services g1-cms-services');
  for (const [titleEn, titleVi, subEn, subVi] of [
    ['Official warranty', 'Bảo hành chính hãng', '24 months nationwide', '24 tháng, hỗ trợ toàn quốc'],
    ['Free shipping', 'Giao hàng miễn phí', 'Trusted carriers', 'Đối tác vận chuyển uy tín'],
    ['30-day replacement', 'Chính sách đổi mới trong 30 ngày', 'Fast, simple process', 'Quy trình đổi mới nhanh chóng, thuận tiện'],
    ['Dedicated support', 'Hỗ trợ tận tâm', '9:00–18:00 · 1900 299 236', '9:00–18:00 · 1900 299 236'],
  ]) {
    const item = g1Node('li');
    item.append(g1Bi(titleEn, titleVi, 'strong'), g1Bi(subEn, subVi, 'span'));
    services.append(item);
  }
  buy.append(services);

  const share = g1Node('p', '', 'g1-cms-share');
  for (const name of ['Facebook', 'TikTok', 'Instagram', 'Shopee']) share.append(g1Live(name, 'span'));
  buy.append(share);

  const sticky = g1Node('div', '', 'g1-cms-sticky-buy');
  sticky.append(
    g1Bi('Sticky buy bar on scroll', 'Thanh mua khi cuộn', 'span'),
    g1Live('21.990.000đ', 'strong'),
    g1Bi('Add to cart', 'Thêm vào giỏ', 'span', 'g1-btn'),
    g1Bi('Buy now', 'Mua ngay', 'span', 'g1-btn g1-btn--solid'),
  );
  buy.append(sticky);

  inner.append(column, buy);
  section.append(inner);
  return section;
}

function g1CmsMenu(block) {
  const section = g1CmsBlock(block);
  section.classList.add('g1-cms-menu-sec');
  const navWrap = g1Node('div', '', 'g3-nav-section');
  navWrap.dataset.hbStickyNav = '';
  const nav = g1Node('nav', '', 'g3 g3-nav g1-cms-nav');
  nav.dataset.g3Nav = '';
  nav.setAttribute('aria-label', 'Product sections');
  const bar = g1Node('div', '', 'g3-wrap g3-nav__inner');
  const title = g1Field(g1Node('a', '', 'g3-nav__brand'), 'card_title');
  title.href = '#g1-1-1';
  title.append(g1Live('X50 Ultra', 'span'));
  const toggle = g1Node('button', '⌄', 'g3-nav__toggle');
  toggle.type = 'button';
  toggle.dataset.g3NavToggle = '';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'g1-nav-links');
  toggle.setAttribute('aria-label', 'Show product sections');
  const links = g1Node('div', '', 'g3-nav__links');
  links.id = 'g1-nav-links';
  for (const [, vi, en, target] of g1CmsTabs) {
    const link = g1Field(g1Node('a'), 'tab_label');
    link.href = '#' + g1CmsId({ id: target });
    link.append(g1Bi(en, vi, 'span'));
    links.append(link);
  }
  bar.append(title, toggle, links);
  nav.append(bar);
  navWrap.append(nav);
  section.append(navWrap);
  return section;
}

function g1CmsHero(block) {
  const section = g1CmsBlock(block);
  const scene = g1Node('div', '', 'g3-hero__scene');
  scene.append(g1CmsPicture(g1CmsAsset('4-0'), '1.1-0', '1440 × 600', '390 × 599'));
  const copy = g1Node('div', '', 'g3-wrap g3-hero__copy');
  copy.append(g1Field(g1Live('Dreame X50 Ultra', 'h2'), 'title'));
  const text = g1Field(g1Bi(
    'Rise up, clean beneath',
    'Nâng tầm làm sạch,\nchinh phục mọi không gian bên dưới',
    'p',
  ), 'text');
  copy.append(text);
  scene.append(copy);
  section.append(scene);
  return section;
}

function g1CmsBento(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const titlesVi = [
    'HyperStream™ DuoBrush chống rối tóc',
    'Hệ thống ProLeap™ đầu tiên trong ngành',
    'Điều hướng VersaLift cho không gian gầm thấp',
    'AceClean™ DryBoard thế hệ mới',
    'Công nghệ cánh tay kép linh hoạt cho góc khuất',
    'Trạm sạc thông minh thích ứng PowerDock™',
    'Lực hút mạnh mẽ, kết quả hoàn hảo',
    'Ứng dụng liền mạch',
    'Điều khiển bằng giọng nói',
  ];
  const deck = g1Node('div', '', 'g1-cards g1-bento');
  (g1Media[5] || []).slice(0, 9).forEach((asset, index) => {
    const card = g1Node('article', '', 'g1-card');
    card.append(g1MediaElement(asset, '1.2-' + index));
    card.append(g1Field(g1Bi(g1Copy.highlights[index] || asset.label, titlesVi[index] || asset.label, 'h3'), 'title'));
    deck.append(card);
  });
  const scroll = g1ScrollCards(deck, 'g1-bento-scroll');
  const ui = g1Node('div', '', 'g1-bento-ui');
  const play = g1Node('button', '', 'g1-bento-play');
  play.type = 'button';
  play.dataset.g1BentoPlay = '';
  play.setAttribute('aria-pressed', 'true');
  const pause = g1Bi('Pause', 'Tạm dừng', 'span');
  const playLabel = g1Bi('Play', 'Phát', 'span');
  playLabel.hidden = true;
  play.append(pause, playLabel);
  const dots = g1Node('div', '', 'g1-bento-dots');
  for (let i = 0; i < 9; i += 1) {
    const dot = g1Node('button', '', 'g1-dot');
    dot.type = 'button';
    dot.dataset.g1Dot = String(i);
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.setAttribute('aria-current', String(i === 0));
    dots.append(dot);
  }
  ui.append(play, dots);
  const wrap = g1Node('div', '', 'g1-bento-wrap');
  wrap.dataset.g1Bento = '';
  wrap.append(scroll, ui);
  body.append(wrap);
  section.append(body);
  return section;
}

function g1CmsExperts(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const wrapBlock = g1Node('div', '', 'g1-pros');
  wrapBlock.append(g1Bi('What the Pros Say', 'Chuyên gia nói gì', 'h2', 'g3-group-heading'));
  const grid = g1Node('div', '', 'g1-expert-grid');
  const videos = ['Q8yIdW3uoTE', '39OtFmiLcsM', '9nuiowaPHzQ'];
  const assets = g1Media[6] || [];
  g1Copy.pros.cards.forEach((card, index) => {
    const article = g1Node('article', '', 'g1-expert-card');
    const frame = g1Node('div', '', 'g1-expert-thumb');
    if (assets[index * 2]) frame.append(g1MediaElement(assets[index * 2], '1.3-' + (index * 2)));
    const play = g1Field(g1Link('', 'https://www.youtube.com/watch?v=' + videos[index]), 'video_url');
    play.className = 'g1-play';
    play.target = '_blank';
    play.rel = 'noopener';
    play.setAttribute('aria-label', 'Watch expert review');
    play.append(g1Node('span', '▶', 'g1-play__icon'));
    frame.append(play);

    const channel = g1Node('div', '', 'g1-expert-channel');
    if (assets[index * 2 + 1]) {
      const logo = g1MediaElement(assets[index * 2 + 1], '1.3-' + (index * 2 + 1));
      logo.classList.add('g1-mark');
      channel.append(logo);
    }
    const meta = g1Node('div', '', 'g1-expert-meta');
    meta.append(
      g1Field(g1Live(card.channel, 'h3'), 'title'),
      g1Field(g1Node('p', card.subs, 'g1-subs'), 'subtitle'),
    );
    channel.append(meta);
    article.append(frame, channel, g1Field(g1Node('p', card.quote, 'g1-expert-quote'), 'text'));
    grid.append(article);
  });
  const scroll = g1Node('div', '', 'g1-expert-scroll');
  const controls = g1Node('div', '', 'g3-controls');
  for (const [dir, label] of [[-1, 'Previous review'], [1, 'Next review']]) {
    const button = g1Node('button', dir < 0 ? '‹' : '›');
    button.type = 'button';
    button.dataset.g1ExpertDir = String(dir);
    button.setAttribute('aria-label', label);
    controls.append(button);
  }
  scroll.append(grid, controls);
  wrapBlock.append(scroll);
  body.append(wrapBlock);
  section.append(body);
  return section;
}

function g1CmsPress(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Bi('Trusted Media Recognition', 'Được truyền thông tin tưởng', 'h2', 'g3-group-heading'));
  const grid = g1Node('div', '', 'g1-press-grid');
  (g1Media[7] || []).slice(0, 6).forEach((asset, index) => {
    const card = g1Node('article', '', 'g3-quote');
    card.append(
      g1MediaElement(asset, '1.4-' + index),
      g1Field(g1Node('p', g1Copy.press.quotes[index] || ''), 'text'),
    );
    grid.append(card);
  });
  body.append(g1ScrollCards(grid, 'g1-press-scroll'));
  section.append(body);
  return section;
}

function g1CmsReveal(block) {
  const data = {
    '2.1': {
      en: g1Copy.clear.title,
      vi: 'Công nghệ vượt chướng ngại vật đầu tiên – cho hiệu quả làm sạch tối ưu.',
      subEn: g1Copy.clear.body,
      subVi: 'Hệ thống ProLeap™ nâng khả năng di chuyển của X50 Ultra lên tầm cao mới với chân cơ học thu gọn, giúp robot vượt qua các chướng ngại trước đây không thể đi qua.',
    },
    '3.1': {
      en: g1Copy.avoid.peace.title,
      vi: 'Tận hưởng không gian làm sạch yên tĩnh, không lo rối tóc',
    },
    '4.1': {
      en: g1Copy.dock.overlay,
      vi: 'Làm sạch rảnh tay, nhẹ nhàng không áp lực',
    },
    '5.1': {
      en: g1Copy.carpetApp.overlay,
      vi: 'Làm sạch theo cách của bạn',
      subEn: g1Copy.carpetApp.line,
      subVi: 'Tùy chỉnh cách làm sạch thảm theo ý bạn qua ứng dụng Dreamehome.',
    },
  }[block.id];
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g1-cms-reveal');
  body.append(g1CmsPicture(g1CmsAsset(block.mediaKey), block.id + '-0', '1440 × 898', '390 × 748'));
  const copy = g1Node('div', '', 'g1-cms-reveal__copy');
  copy.append(g1Field(g1Bi(data.en, data.vi, 'h2'), 'title'));
  if (data.subEn) copy.append(g1Field(g1Bi(data.subEn, data.subVi, 'p'), 'text'));
  body.append(copy);
  section.append(body);
  return section;
}

function g1CmsPin(block) {
  const isFirst = block.id === '2.2';
  const headingEn = isFirst ? g1Copy.ledges.title : g1Copy.legs.mapTitle;
  const headingVi = isFirst ? 'Chinh phục gờ cao, vận hành êm ái' : 'Bản đồ 360° thông minh & làm sạch gầm thấp';
  const items = isFirst ? g1Copy.ledges.blocks : g1Copy.legs.tabs;
  const mediaKey = isFirst ? '9-0' : '11-1';

  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Bi(headingEn, headingVi, 'h2', 'g3-group-heading'));
  body.append(g1CmsPicture(g1CmsAsset(mediaKey), block.id + '-0', '1440 × 900', '350 × 197'));
  const tabs = g1Switcher(items.map(tab => ({ label: tab.title, copy: tab.body })), 'pin-' + block.id.replace('.', '-'));
  tabs.classList.add('g1-tabs-below');
  tabs.querySelectorAll('[data-g3-tab]').forEach(t => g1Field(t, 'title'));
  tabs.querySelectorAll('.g1-tab-copy').forEach(p => g1Field(p, 'text'));
  body.append(tabs);
  section.append(body);
  return section;
}

function g1CmsCompare(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const pair = g1Node('div', '', 'g1-compare-pair');
  const assets = g1Media[10] || [];
  const cards = [
    {
      prefixEn: 'with', prefixVi: 'Với',
      badgeEn: 'DREAME', badgeVi: 'DREAME',
      bodyEn: g1Copy.versus[0].body,
      bodyVi: 'Vượt qua ngưỡng cửa một lớp cao 4,2cm một cách mượt mà, kết hợp né chướng ngại vật linh hoạt.',
    },
    {
      prefixEn: 'with', prefixVi: 'Với',
      badgeEn: 'Others', badgeVi: 'Hãng khác',
      bodyEn: g1Copy.versus[1].body,
      bodyVi: 'Không thể vượt qua ngưỡng cửa cao 4cm, dễ bị hư hỏng và va chạm với chướng ngại vật.',
    },
  ];
  cards.forEach((card, index) => {
    const article = g1Node('article', '', 'g1-versus');
    const frame = g1Node('div', '', 'g1-versus__frame');
    const media = g1MediaElement(assets[index], '2.3-' + index);
    const cover = assets[index + 2];
    const video = media.querySelector('video');
    if (cover && video) {
      video.poster = cover.desktop.preview;
      video.dataset.posterDesktop = cover.desktop.preview;
      video.dataset.posterMobile = cover.mobile.preview;
    }
    frame.append(media);
    if (cover) {
      const poster = g1MediaElement(cover, '2.3-' + (index + 2));
      poster.classList.add('g1-versus__poster');
      frame.append(poster);
    }
    const badge = g1Node('p', '', 'g1-versus__badge');
    badge.append(
      g1Field(g1Bi(card.prefixEn, card.prefixVi, 'span'), 'badge_prefix'),
      g1Field(g1Bi(card.badgeEn, card.badgeVi, 'b'), 'badge_text'),
    );
    frame.append(badge);
    article.append(frame, g1Field(g1Bi(card.bodyEn, card.bodyVi, 'p', 'g1-versus__caption'), 'text'));
    pair.append(article);
  });
  body.append(pair);
  section.append(body);
  return section;
}

function g1CmsRef(block, key, chip, noBleed) {
  const asset = g1CmsAsset(key);
  if (chip) {
    const media = g1FeatureMedia(asset, block.id + '-0', chip);
    const inner = media.querySelector('[data-g1-media]');
    inner?.classList.remove('g1-desktop-art');
    if (noBleed) inner?.classList.remove('g1-full-desktop', 'g1-full-mobile');
    return media;
  }
  const media = g1MediaElement(asset, block.id + '-0');
  media.classList.remove('g1-desktop-art');
  if (noBleed) media.classList.remove('g1-full-desktop', 'g1-full-mobile');
  return media;
}

function g1CmsStatChip(value, label, valueFirst) {
  const chip = g1Field(g1Node('p', '', 'g1-stat-chip'), 'stats');
  const strong = g1Node('strong', value);
  const span = g1Node('span', label);
  chip.append(...(valueFirst ? [strong, span] : [span, strong]));
  return chip;
}

function g1CmsTwoText(title, body, media) {
  const intro = g1Node('div', '', 'g1-twotext');
  const head = g1Node('div', '', 'g1-twotext__head');
  head.append(g1Field(g1Node('h2', title), 'title'), g1Field(g1Node('p', body, 'g1-twotext__desk'), 'text'));
  intro.append(head, media, g1Field(g1Node('p', body, 'g1-twotext__mob'), 'text'));
  return intro;
}

function g1CmsCover(block, key, placement, ...nodes) {
  const wrap = g1CoverCopy(g1CmsAsset(key), block.id + '-0', ...nodes);
  wrap.querySelector('[data-g1-media]')?.classList.remove('g1-full-desktop', 'g1-full-mobile');
  if (placement) wrap.classList.add('g1-cover-copy--' + placement);
  return wrap;
}

function g1CmsSlotScene(block) {
  if (block.id === '2.4') {
    const wrap = g1Node('div', '', 'g3-wrap g1-block__inner g1-us-stack');
    wrap.append(
      g1Field(g1Node('h2', g1Copy.legs.title, 'g3-group-heading'), 'title'),
      g1CmsRef(block, '11-0', null, true),
      g1Field(g1Node('p', g1Copy.legs.body, 'g1-us-lead'), 'text'),
    );
    return wrap;
  }
  if (block.id === '2.6') {
    const copy = g1Copy.avoid.obstacles;
    return g1CmsTwoText(copy.title, copy.body, g1CmsRef(block, '12-0', g1CmsStatChip(copy.stat, copy.statLabel, true), true));
  }
  if (block.id === '2.7') {
    const copy = g1Copy.avoid.light;
    return g1CmsCover(block, '12-1', 'bottom', g1Field(g1Node('h2', copy.title), 'title'), g1Field(g1Node('p', copy.body), 'text'));
  }
  if (block.id === '3.2') {
    const copy = g1Copy.avoid.turbo;
    const wrap = g1Node('div', '', 'g3-wrap g1-block__inner');
    const scene = g1Node('div', '', 'g1-us-media-text');
    const text = g1Node('div', '', 'g1-us-media-text__copy');
    text.append(g1Field(g1Node('h2', copy.title, 'g3-group-heading'), 'title'), g1Field(g1Node('p', copy.body), 'text'));
    scene.append(g1CmsRef(block, '12-3', null, true), text);
    wrap.append(scene);
    return wrap;
  }
  if (block.id === '3.3') {
    const copy = g1Copy.avoid.hair;
    const stats = g1Field(g1Node('div', '', 'g1-hair-stats'), 'stats');
    for (const [value, label] of copy.stats) stats.append(g1Stat(value, label));
    const hair = g1Node('div', '', 'g1-hair');
    hair.append(g1Field(g1Node('h2', copy.title), 'title'), g1CmsRef(block, '12-4', stats, true), g1Field(g1Node('p', copy.body), 'text'));
    return hair;
  }
  if (block.id === '4.2') {
    const copy = g1Copy.dock;
    return g1CmsTwoText(copy.title, copy.body, g1CmsRef(block, '16-1', g1CmsStatChip(copy.stat, copy.statLabel, false), true));
  }
  if (block.id === '4.4') {
    const copy = g1Copy.dockFeatures;
    return g1CmsCover(block, '17-7', 'top', g1Field(g1Node('h2', copy.dirtTitle), 'title'), g1Field(g1Node('p', copy.dirtBody), 'text'));
  }
  if (block.id === '5.2') {
    const copy = g1Copy.carpetApp;
    const follow = g1Node('div', '', 'g1-follow g1-follow--dark');
    const inner = g1Node('div', '', 'g1-follow__inner');
    inner.append(g1Field(g1Node('h2', copy.title), 'title'), g1Field(g1Node('p', copy.body), 'text'), g1CmsRef(block, '19-1', null, true));
    follow.append(inner);
    return follow;
  }
  if (block.id === '5.4') {
    return g1CmsCover(block, '20-4', 'start', g1Field(g1Node('h2', g1Copy.carpetModes.end), 'title'));
  }
  if (block.id === '5.7') {
    const copy = g1Copy.slides.matter;
    const wrap = g1Node('div', '', 'g3-wrap g1-block__inner g1-us-stack');
    wrap.append(
      g1Field(g1Node('h2', copy.title, 'g3-group-heading'), 'title'),
      g1Field(g1Node('p', copy.body, 'g1-us-lead'), 'text'),
      g1CmsRef(block, '22-3', null, true),
    );
    return wrap;
  }
  const copy = g1Copy.connected.charge;
  const wrap = g1Node('div', '', 'g3-wrap g1-block__inner');
  const charge = g1Node('div', '', 'g1-charge');
  charge.append(
    g1Field(g1Node('h2', copy.title, 'g3-group-heading'), 'title'),
    g1Field(g1Node('p', copy.body, 'g1-us-lead'), 'text'),
    g1CmsRef(block, '23-3', null, true),
  );
  const stats = g1Field(g1Node('div', '', 'g1-statrow g1-statrow--four'), 'stats');
  for (const stat of copy.stats) stats.append(g1Node('p', stat));
  charge.append(stats);
  wrap.append(charge);
  return wrap;
}

function g1CmsSlotView(block) {
  const section = g1CmsBlock(block);
  section.append(g1CmsSlotScene(block));
  const note = g1Node('div', '', 'g3-wrap g1-slot__note');
  note.append(g1Bi(
    block.meta + ' · entry #' + block.entryIndex + ' / 11 (' + block.slotLayout + ', mobile: ' + block.mobilePos + ')',
    block.meta + ' · mục #' + block.entryIndex + ' / 11 (' + block.slotLayout + ', mobile: ' + block.mobilePos + ')',
    'p',
    'g1-slot__kicker',
  ));
  section.append(note);
  return section;
}

function g1CmsTabbed(block) {
  const isFirst = block.id === '3.4';
  const items = isFirst ? g1Copy.brushes.tabs : g1Copy.carpetModes.tabs;
  const mediaGroup = isFirst ? 13 : 20;
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  if (isFirst) body.append(g1Bi(g1Copy.brushes.title, 'Chổi kép, hiệu quả gấp đôi', 'h2', 'g3-group-heading'));
  const assets = (g1Media[mediaGroup] || []).slice(0, items.length);
  const tabs = g1CopyTabs(block.id, assets, items);
  tabs.querySelectorAll('[data-g3-tab]').forEach(t => g1Field(t, 'title'));
  tabs.querySelectorAll('.g1-tab-copy').forEach(p => g1Field(p, 'text'));
  body.append(tabs);
  section.append(body);
  return section;
}

function g1CmsPan(block) {
  const section = g1CmsBlock(block);
  const reach = g1Copy.reach;
  const wrap = g1Node('div', '', 'g3-wrap g1-block__inner');
  const body = g1Node('div', '', 'g1-side-reach g1-bleed');
  body.append(g1CmsPicture(g1CmsAsset('14-0'), '3.5-0', '1440 × 1305', '390 × 749'));
  const copy = g1Node('div');
  copy.append(
    g1Field(g1Bi(reach.title, 'Vươn xa hơn với SideReach™', 'h2'), 'title_1'),
    g1Field(g1Node('p', reach.body), 'text_1'),
  );
  const stats = g1Field(g1Node('dl', '', 'g1-sidereach-stats'), 'stats');
  for (const [value, labelEn, labelVi] of [
    ['100%', 'Coverage* Cleaning of Edges and Corners', 'Độ phủ làm sạch*'],
    ['99%', 'Edge & Corner Coverage', 'Độ phủ cạnh'],
    ['<1mm', 'Along the Edge', 'Sát mép'],
    ['4cm', 'Under Furniture', 'Gầm đồ'],
  ]) {
    stats.append(g1Bi(labelEn, labelVi, 'dt'), g1Live(value, 'dd'));
  }
  body.append(copy, stats);
  wrap.append(
    body,
    g1Field(g1Bi(reach.corners, 'Làm sạch tận góc khuất', 'h2', 'g3-group-heading g1-pan-second'), 'title_2'),
    g1Field(g1Node('p', reach.cornersBody, 'g1-story__body'), 'text_2'),
  );
  section.append(wrap);
  return section;
}

function g1CmsColumns(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const pair = g1Node('div', '', 'g1-cards g1-pair');
  const viTitles = ['Giữ chổi luôn khô ráo', 'Bảo vệ thảm của bạn'];
  g1Copy.triple.forEach((item, index) => {
    const card = g1Node('article', '', 'g1-card');
    card.append(
      g1CmsPicture((g1Media[15] || [])[index], '3.6-' + index, '420 × 298', '350 × 286'),
      g1Field(g1Bi(item.title, viTitles[index], 'h3'), 'title'),
      g1Field(g1Node('p', item.body), 'text'),
    );
    pair.append(card);
  });
  body.append(pair);
  section.append(body);
  return section;
}

function g1CmsAccordion(block) {
  const isFirst = block.id === '4.3';
  const items = isFirst ? g1Copy.dockFeatures.items : g1Copy.remop;
  const assets = (g1Media[block.mediaFrom] || []).slice(0, items.length);
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const acc = g1CopyAccordion(block.id, assets, items);
  acc.querySelectorAll('.g1-accordion__controls strong').forEach(el => g1Field(el, 'title'));
  acc.querySelectorAll('.g1-acc-body').forEach(el => g1Field(el, 'text'));
  body.append(acc);
  if (isFirst) {
    const iconAssets = (g1Media[17] || []).slice(5, 7);
    if (iconAssets.length) {
      const icons = g1Field(g1Node('div', '', 'g1-dock-icons'), 'highlights');
      iconAssets.forEach((asset, index) => {
        const item = g1Node('div');
        item.append(g1MediaElement(asset, '4.3-icon-' + index), g1Node('span', g1Copy.dockFeatures.items[0].icons[index]));
        icons.append(item);
      });
      body.append(icons);
    }
  }
  section.append(body);
  return section;
}

function g1CmsCarousel(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Live('TEST', 'h2', 'g3-group-heading'));
  body.append(g1Bi(block.knownEn, block.knownVi, 'p', 'g1-cms-warn'));
  const deck = g1Node('div', '', 'g1-cards g1-carousel');
  g1Copy.pets.cards.forEach((item, index) => {
    const card = g1Node('article', '', 'g1-card');
    card.append(
      g1CmsPicture((g1Media[21] || [])[index], '5.5-' + index, '593 × 356', '227 × 198'),
      g1Field(g1Node('h3', item.title), 'title'),
      g1Field(g1Node('p', item.body), 'text'),
    );
    deck.append(card);
  });
  body.append(g1ScrollCards(deck));
  section.append(body);
  return section;
}

function g1CmsScroll(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const assets = (g1Media[22] || []).slice(0, 3);
  const group = g1Node('div', '', 'g3-switcher g1-switcher g1-tabs-below g1-split-tabs');
  group.dataset.g3Switcher = '';
  const tabs = g1Node('div', '', 'g3-switcher__tabs');
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', 'Cleaning features');
  const panels = g1Node('div', '', 'g3-switcher__panels');
  g1Copy.slides.items.forEach((item, index) => {
    const id = 'g1-tab-5-6-' + index;
    const button = g1Node('button', item.title);
    button.type = 'button';
    button.id = id;
    button.dataset.g3Tab = '';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(index === 0));
    button.setAttribute('aria-controls', id + '-panel');
    button.tabIndex = index === 0 ? 0 : -1;
    const panel = g1Node('div');
    panel.id = id + '-panel';
    panel.dataset.g3Panel = '';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', id);
    panel.hidden = index !== 0;
    const head = g1Node('div', '', 'g1-split');
    head.append(g1Field(g1Node('h3', item.title), 'title'), g1Field(g1Node('p', item.body), 'text'));
    panel.append(head);
    if (assets[index]) panel.append(g1CmsPicture(assets[index], '5.6-' + index, '900 × 450', '350 × 286'));
    tabs.append(button);
    panels.append(panel);
  });
  group.append(tabs, panels);
  body.append(group);
  section.append(body);
  return section;
}

function g1CmsCards(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const copy = g1Copy.connected;
  body.append(g1Bi(copy.title, 'Kết nối toàn diện, làm sạch thông minh', 'h2', 'g3-group-heading'));
  const grid = g1Node('div', '', 'g1-connect');

  const watch = g1Node('article', '', 'g1-connect__watch');
  watch.append(
    g1Field(g1Bi(copy.watch.title, 'Tương thích Apple Watch', 'h3'), 'title'),
    g1Field(g1Node('p', copy.watch.body), 'text'),
    g1CmsPicture((g1Media[23] || [])[0], '5.8-0', '900 × 401', '350 × 430'),
  );

  const voice = g1Node('article');
  voice.append(
    g1Field(g1Bi(copy.voice.title, 'Làm sạch cùng trợ lý ảo', 'h3'), 'title'),
    g1Field(g1Node('p', copy.voice.body), 'text'),
  );
  const icons = g1Field(g1Node('div', '', 'g1-connected-icons'), 'icons');
  (g1Media[23] || []).slice(4, 8).forEach((asset, index) => {
    const item = g1Node('div');
    item.append(g1MediaElement(asset, '5.8-icon-' + index), g1Node('span', copy.voice.icons[index]));
    icons.append(item);
  });
  voice.append(icons);

  const widgets = g1Node('article');
  widgets.append(
    g1Field(g1Bi(copy.widgets.title, 'Truy cập một chạm với Widget', 'h3'), 'title'),
    g1Field(g1Node('p', copy.widgets.body), 'text'),
    g1CmsPicture((g1Media[23] || [])[2], '5.8-2', '443 × 401', '350 × 430'),
  );

  grid.append(watch, voice, widgets);
  body.append(grid);
  section.append(body);
  return section;
}

function g1CmsBox(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Bi("What's in the box", 'Trong hộp có gì', 'h2', 'g3-group-heading'));
  const assets = g1Media[24] || [];
  const heroAsset = assets.find(a => a.role === 'Package hero') || assets[0];
  const thumbs = assets.filter(a => a.role === 'Grid thumbnail');
  const enlarged = assets.filter(a => a.role === 'Accessory enlarged view');
  const namesVi = [
    ['Robot hút bụi', 'x1'], ['Trạm đế', 'x1'], ['Chổi chính (đã lắp sẵn)', 'x1'], ['Nắp chắn chổi (đã lắp sẵn)', 'x1'],
    ['Chổi cạnh (đã lắp sẵn)', 'x1'], ['Chất chống cặn (đã lắp sẵn)', 'x1'], ['Hộp chứa bụi (đã lắp sẵn)', 'x1'],
    ['Khay giữ miếng lau', 'x2'], ['Miếng lau', 'x2'], ['Túi chứa bụi', 'x2'], ['Dụng cụ vệ sinh', 'x1'],
    ['Dung dịch vệ sinh 200ml', 'x1'], ['Thanh nối dài dốc trạm đế', 'x1'], ['Hướng dẫn nhanh', 'x1'], ['Hướng dẫn sử dụng', 'x1'],
  ];

  const layout = g1Node('div', '', 'g1-pack-layout');
  const viewer = g1Node('div', '', 'g1-pack-viewer');
  const hero = g1Node('figure', '', 'g1-pack-hero');
  hero.id = 'g1-cms-pack-hero';
  if (heroAsset) hero.append(g1CmsPicture(heroAsset, '6.1-overview', '399 × 399', '350 × 350'));
  hero.append(g1Field(g1Live('X50 Ultra', 'figcaption'), 'box_overview_title'));
  viewer.append(hero);

  const items = g1Node('div', '', 'g1-pack-items');
  thumbs.forEach((asset, index) => {
    const labelVi = namesVi[index]?.[0] || asset.label;
    const qty = namesVi[index]?.[1] || '';
    const big = enlarged[index];
    if (big) {
      const panel = g1Node('figure', '', 'g1-pack-enlarged');
      panel.dataset.g1PackDetail = String(index);
      panel.id = 'g1-cms-pack-detail-' + index;
      panel.hidden = true;
      const close = g1Bi('Close', 'Đóng', 'button');
      close.type = 'button';
      close.dataset.g1PackClose = '';
      close.setAttribute('aria-controls', hero.id);
      const cap = g1Node('figcaption');
      cap.append(g1Bi(asset.label, labelVi + (qty ? ' ' + qty : ''), 'span'));
      panel.append(g1CmsPicture(big, '6.1-large-' + index, '399 × 399', '350 × 350'), cap, close);
      viewer.append(panel);
    }

    const card = g1Node('figure');
    card.append(g1CmsPicture(asset, '6.1-' + index, '399 × 399', '350 × 350'));
    if (big) {
      const control = g1Node('button', '+');
      control.type = 'button';
      control.dataset.g1PackOpen = String(index);
      control.setAttribute('aria-controls', 'g1-cms-pack-detail-' + index);
      control.setAttribute('aria-expanded', 'false');
      control.setAttribute('aria-label', labelVi);
      card.append(control);
    }
    const cap = g1Node('figcaption');
    cap.append(
      g1Field(g1Bi(asset.label.replace(/\s+x\d+$/i, ''), labelVi, 'span', 'g1-pack-name'), 'title'),
      ...(qty ? [g1Field(g1Live(qty, 'span', 'g1-pack-qty'), 'quantity')] : []),
    );
    card.append(cap);
    if (index >= 4) card.classList.add('g1-pack-past-mobile');
    if (index >= 9) card.classList.add('g1-pack-past-desktop');
    items.append(card);
  });

  const more = g1Node('button', '', 'g1-pack-more');
  more.type = 'button';
  more.dataset.g1PackMore = '';
  more.setAttribute('aria-expanded', 'false');
  const moreLabel = g1Bi('See more', 'Xem thêm', 'span');
  const lessLabel = g1Bi('Show less', 'Thu gọn', 'span');
  lessLabel.hidden = true;
  more.append(moreLabel, lessLabel);

  layout.append(viewer, items, more);
  body.append(layout);
  body.append(g1Bi('Desktop shows 9 items, mobile shows 4, then See more.', 'Desktop hiện 9 món, di động hiện 4, rồi Xem thêm.', 'p', 'g1-cms-muted'));
  section.append(body);
  return section;
}

function g1CmsSpec(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Bi('Specifications', 'Thông số kỹ thuật', 'h2', 'g3-group-heading'));
  body.append(g1CmsPicture(g1CmsAsset('25-0'), '6.2-0', '900 × 450', '350 × 350'));
  const groups = [
    [
      'Dimensions & Weight', 'Kích thước & Trọng lượng',
      [
        ['Robot dimensions', 'Kích thước robot', '350 × 350 × 89mm (VersaLift retracted)', '350 × 350 × 89mm (thu cảm biến VersaLift)'],
        ['Robot weight', 'Trọng lượng robot', '4.53kg', '4,53kg'],
        ['Base station dimensions', 'Kích thước trạm sạc', '457 × 340 × 590mm', '457 × 340 × 590mm'],
      ],
    ],
    [
      'Battery & Charging', 'Pin & Sạc',
      [['Battery capacity', 'Dung lượng pin', '6,400mAh', '6.400mAh']],
    ],
    [
      'Performance', 'Hiệu năng',
      [
        ['Suction power', 'Lực hút', '20,000Pa', '20.000Pa'],
        ['Obstacle crossing', 'Khả năng vượt vật cản', '60mm (two steps)', '60mm (bậc thềm đôi)'],
      ],
    ],
  ];
  const wrap = g1Field(g1Node('div', '', 'g1-spec-groups'), 'content');
  for (const [titleEn, titleVi, rows] of groups) {
    const group = g1Node('section');
    group.append(g1Bi(titleEn, titleVi, 'h3'));
    const list = g1Node('dl', '', 'g3-spec-table');
    for (const [lEn, lVi, vEn, vVi] of rows) {
      list.append(g1Bi(lEn, lVi, 'dt'), g1Bi(vEn, vVi, 'dd'));
    }
    group.append(list);
    wrap.append(group);
  }
  body.append(wrap);
  body.append(g1Field(g1Bi(
    'Three groups are visible initially, then the rest behind See more. Live X50 sheet (shortened).',
    'Hiện sẵn 3 nhóm, phần còn lại nằm sau nút Xem thêm. Bảng X50 đang live (rút gọn).',
    'p',
    'g1-cms-muted',
  ), 'note'));
  section.append(body);
  return section;
}

function g1CmsModels(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Bi('Find your perfect Robot', 'Tìm robot phù hợp với bạn', 'h2', 'g3-group-heading'));
  const table = g1Field(g1Node('table', '', 'g1-compare-table'), 'specs');
  const head = table.createTHead().insertRow();
  head.append(g1Node('th'));
  const thumb = g1CmsAsset('25-1');
  [['Mới', 'New', 'X50 Ultra', true], ['', '', 'X40 Ultra', false]].forEach(([bVi, bEn, name, showThumb]) => {
    const cell = g1Node('th');
    if (showThumb && thumb) cell.append(g1MediaElement(thumb, '6.3-0'));
    if (bEn) cell.append(g1Field(g1Bi(bEn, bVi, 'span', 'g1-new'), 'badge'));
    cell.append(g1Field(g1Live(name, 'strong'), 'name'));
    head.append(cell);
  });
  const rows = [
    ['Obstacle Crossing Height', 'Khả năng vượt vật cản', '60mm (two steps)', '60mm (bậc thềm đôi)', '22mm', '22mm'],
    ['Navigation', 'Điều hướng', 'VersaLift DToF', 'VersaLift DToF', 'LDS', 'LDS'],
    ['Maximum Suction', 'Lực hút tối đa', '20,000Pa', '20.000Pa', '12,000Pa', '12.000Pa'],
    ['Main Brush Lifting', 'Nâng chổi chính', '✓', '✓', '✓', '✓'],
    ['Bacteria Removal', 'Khử khuẩn', '✓', '✓', '×', '×'],
  ];
  const tbody = table.createTBody();
  for (const [lEn, lVi, aEn, aVi, bEn, bVi] of rows) {
    const line = tbody.insertRow();
    line.insertCell().append(g1Bi(lEn, lVi, 'span'));
    const c1 = line.insertCell();
    c1.append(aEn === '✓' || aEn === '×' ? g1MarkCell(aEn) : g1Bi(aEn, aVi, 'span'));
    const c2 = line.insertCell();
    c2.append(bEn === '✓' || bEn === '×' ? g1MarkCell(bEn) : g1Bi(bEn, bVi, 'span'));
  }
  body.append(table);
  body.append(g1Bi(
    'First column stays highlighted. Up to 3 columns; later rows follow column 1 labels.',
    'Cột đầu được tô nổi bật. Tối đa 3 cột; các hàng theo đúng nhãn cột 1.',
    'p',
    'g1-cms-muted',
  ));
  section.append(body);
  return section;
}

function g1CmsRemarks(block) {
  const section = g1CmsBlock(block);
  section.classList.add('g1-cms-remarks-sec');
  const body = g1Node('div', '', 'g3-wrap g1-block__inner g1-remarks');
  body.append(g1Bi('Remarks', 'Ghi chú', 'h2', 'g3-group-heading'));
  const lines = [
    [
      '1. *Like never before: compared to previous generation products, data as of release date.',
      '1. *Như chưa từng có: so sánh với sản phẩm thế hệ trước, số liệu tính đến ngày ra mắt.',
    ],
    [
      '2. *6cm: gap between steps must exceed 4cm. Single step max 4.2cm in lab testing.',
      '2. *6cm: khoảng cách giữa các bậc phải lớn hơn 4cm. Vật cản đơn tối đa 4,2cm trong phòng thí nghiệm.',
    ],
    [
      '3. *89mm: with VersaLift retracted, robot cleans under low furniture close to body height.',
      '3. *89mm: khi bật VersaLift, robot có thể làm sạch dưới đồ nội thất gần bằng chiều cao thân máy.',
    ],
    [
      '4. *Up to 20,000Pa: measured in internal lab testing.',
      '4. *Lên đến 20.000Pa: đo trong phòng thí nghiệm.',
    ],
  ];
  for (const [en, vi] of lines) body.append(g1Field(g1Bi(en, vi, 'p'), 'remarks'));
  body.append(g1Bi(
    'X50 has more lines in custom.remarks. Each line is one note.',
    'X50 còn nhiều dòng trong custom.remarks. Mỗi dòng là một ghi chú.',
    'p',
    'g1-cms-muted',
  ));
  section.append(body);
  return section;
}

function g1CmsFaq(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Bi('FAQs', 'Câu hỏi thường gặp', 'h2', 'g3-group-heading'));
  const faq = g1Node('div', '', 'g3-faq');
  const items = [
    [
      'What are the main upgrades of X50 Ultra compared to X40 Ultra?',
      'X50 Ultra có những nâng cấp chính nào so với X40 Ultra?',
      'Suction power, main brush type, liftable VersaLift navigation, and obstacle-crossing height.',
      'Lực hút, loại chổi chính, khả năng nâng cảm biến và chiều cao vượt chướng ngại vật.',
    ],
    [
      'What does the accessories kit include?',
      'Bộ phụ kiện bao gồm những gì?',
      'HyperStream DuoBrush, side brushes, filter, dust bags, mop pads, and cleaning solution.',
      'Chổi đôi chống rối, chổi cạnh, bộ lọc, túi bụi, miếng lau và nước lau sàn.',
    ],
    [
      'Which cleaning modes does X50 Ultra support?',
      'X50 Ultra hỗ trợ những chế độ làm sạch nào?',
      'Vacuum Only, Mop Only, Vac & Mop, and Mop After Vac.',
      'Chỉ hút, chỉ lau, hút và lau, hút trước – lau sau.',
    ],
    [
      'Will the mop get moldy after cleaning liquid messes?',
      'Miếng lau có bị ẩm mốc sau khi lau vết bẩn dạng lỏng không?',
      'No. Automatic 45°C hot air drying dries the mops quickly.',
      'Không. Có sấy khí nóng 45°C.',
    ],
    [
      'Is the self-cleaning hot water temperature adjustable?',
      'Có chỉnh được nhiệt độ nước tự làm sạch không?',
      'Yes: 80°C, 60°C, 45°C, and room temperature in Dreamehome.',
      'Có. 80°C, 60°C, 45°C và nhiệt độ phòng, trong Dreamehome.',
    ],
  ];
  for (const [qEn, qVi, aEn, aVi] of items) {
    const details = g1Node('details');
    details.append(g1Field(g1Bi(qEn, qVi, 'summary'), 'question'), g1Field(g1Bi(aEn, aVi, 'p'), 'answer'));
    faq.append(details);
  }
  body.append(faq);
  section.append(body);
  return section;
}

function g1CmsReviews(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Field(g1Bi('Customer Reviews', 'Đánh giá của khách hàng', 'h2', 'g3-group-heading'), 'heading'));
  body.append(g1Bi(
    'Judge.me review widget. No product metafield to fill — ratings and reviews come directly from Judge.me.',
    'Widget Judge.me. Không có metafield sản phẩm để điền — sao và đánh giá lấy trực tiếp từ Judge.me.',
    'p',
  ));
  body.append(g1Field(g1Bi('Menu label: Đánh giá', 'Nhãn menu: Đánh giá', 'p', 'g1-cms-review-tab'), 'tab_label'));
  section.append(body);
  return section;
}

const g1CmsRenderers = {
  buy: g1CmsBuy,
  menu: g1CmsMenu,
  hero: g1CmsHero,
  bento: g1CmsBento,
  experts: g1CmsExperts,
  press: g1CmsPress,
  reveal: g1CmsReveal,
  pin: g1CmsPin,
  compare: g1CmsCompare,
  slot: g1CmsSlotView,
  tabs: g1CmsTabbed,
  pan: g1CmsPan,
  columns: g1CmsColumns,
  accordion: g1CmsAccordion,
  carousel: g1CmsCarousel,
  scroll: g1CmsScroll,
  cards: g1CmsCards,
  box: g1CmsBox,
  spec: g1CmsSpec,
  models: g1CmsModels,
  remarks: g1CmsRemarks,
  faq: g1CmsFaq,
  reviews: g1CmsReviews,
};

const g1EditorSectionsEn = {
  buy: 'Dreame Product Info',
  menu: 'Product menu',
  1: '1. Overview',
  2: '2. Obstacle crossing',
  3: '3. Powerful cleaning',
  4: '4. PowerDock',
  5: '5. Intelligence',
  6: '6. Accessories & Specs',
  reviews: 'Customer reviews',
};

function g1CmsGroup(stage, block, seen) {
  if (seen.has(block.group) || !/^[1-6]$/.test(block.group)) return;
  seen.add(block.group);
  const band = g1Node('div', '', 'g1-cms-tab');
  band.id = 'g1-tab-' + block.group;
  band.append(g1Bi(g1EditorSectionsEn[block.group] || block.themeEn, g1EditorSections[block.group] || block.themeVi, 'h2'));
  stage.append(band);
}

function g1CmsPair(value) {
  const match = String(value || '').match(/(\d+)\s*×\s*(\d+)/);
  return match ? match[1] + ' × ' + match[2] : '';
}

function g1SpecEntry(sel, slot, pc, mb, fmt, sm) {
  return {
    sel,
    slot,
    pc,
    mb: mb || '',
    pcRatio: '',
    mbRatio: '',
    fmt: fmt || 'SOP',
    sm: !!sm,
    sourceLabel: 'SOP upload',
    copyTitle: 'Click to copy the SOP upload size',
  };
}

function g1CmsSpecs(block) {
  const id = block.id;
  if (id === 'Buy') {
    const specs = [];
    for (let i = 0; i < 6; i += 1) {
      specs.push(g1SpecEntry('[data-g1-media="buy-' + i + '"]', 'Buy box · Gallery #' + (i + 1), '1600 × 1600', '1600 × 1600', '1:1', false));
    }
    for (let i = 0; i < 2; i += 1) {
      specs.push(g1SpecEntry('[data-g1-media="buy-swatch-' + i + '"]', 'Buy box · Variant swatch', '216 × 216', '216 × 216', 'Crop', true));
    }
    return specs;
  }
  if (id === '1.2') {
    // Exact per-tile Meowcart SOP dimensions for the 9-tile bento grid
    const tileSizes = [
      ['Tile 1', '1600 × 1344', '1200 × 1800', false],
      ['Tile 2 (tall)', '1600 × 2400', '1200 × 1800', false],
      ['Tile 3', '1600 × 1344', '1200 × 1800', false],
      ['Tile 4', '1600 × 1068', '1200 × 1800', false],
      ['Tile 5', '1600 × 1068', '1200 × 1800', false],
      ['Tile 6', '1600 × 784', '1200 × 1800', true],
      ['Tile 7', '1600 × 784', '1200 × 1800', true],
      ['Tile 8', '1600 × 1344', '1200 × 1800', true],
      ['Tile 9', '1600 × 1344', '1200 × 1800', true],
    ];
    return tileSizes.map(([label, pc, mb, sm], idx) =>
      g1SpecEntry('[data-g1-media="1.2-' + idx + '"]', block.en + ' · ' + label, pc, mb, 'SOP', sm));
  }
  if (id === '1.3') {
    const specs = [];
    for (let i = 0; i < 3; i += 1) {
      specs.push(g1SpecEntry('[data-g1-media="1.3-' + (i * 2) + '"]', 'Expert video #' + (i + 1) + ' (YouTube)', '1280 × 720', '1280 × 720', 'YouTube', false));
      specs.push(g1SpecEntry('[data-g1-media="1.3-' + (i * 2 + 1) + '"]', 'Channel logo #' + (i + 1), '200 × 200', '200 × 200', 'Logo', true));
    }
    return specs;
  }
  if (id === '1.4') {
    return Array.from({ length: 6 }, (_, i) =>
      g1SpecEntry('[data-g1-media="1.4-' + i + '"]', 'Press logo #' + (i + 1), '400 × 400', '400 × 400', 'Logo', true));
  }
  if (id === '2.3') {
    return [
      g1SpecEntry('[data-g1-media="2.3-0"]', 'Compare · Dreame (hover video)', '1920 × 1080', '', 'MP4', false),
      g1SpecEntry('[data-g1-media="2.3-1"]', 'Compare · Others (hover video)', '1920 × 1080', '', 'MP4', false),
      g1SpecEntry('[data-g1-media="2.3-2"]', 'Compare · Dreame still', '1800 × 1490', '', 'SOP', false),
      g1SpecEntry('[data-g1-media="2.3-3"]', 'Compare · Others still', '1800 × 1490', '', 'SOP', false),
    ];
  }
  if (id === '3.4' || id === '5.3') {
    const count = id === '3.4' ? 2 : 4;
    return Array.from({ length: count }, (_, i) =>
      g1SpecEntry('[data-g1-media="' + id + '-' + i + '"]', block.en + ' · Tab ' + (i + 1), '2400 × 1200', '', 'SOP', false));
  }
  if (id === '3.6') {
    return [0, 1].map(i =>
      g1SpecEntry('[data-g1-media="3.6-' + i + '"]', block.en + ' · Column ' + (i + 1), '1800 × 1278', '1200 × 980', 'SOP', false));
  }
  if (id === '4.3' || id === '4.5') {
    const count = id === '4.3' ? 5 : 2;
    const specs = Array.from({ length: count }, (_, i) =>
      g1SpecEntry('[data-g1-media="' + id + '-' + i + '"]', block.en + ' · Item ' + (i + 1), '1600 × 1548', '', 'SOP', false));
    if (id === '4.3') {
      specs.push(
        g1SpecEntry('[data-g1-media="4.3-icon-0"]', 'Highlight icon 1', '159 × 90', '159 × 90', 'Icon', true),
        g1SpecEntry('[data-g1-media="4.3-icon-1"]', 'Highlight icon 2', '90 × 90', '90 × 90', 'Icon', true),
      );
    }
    return specs;
  }
  if (id === '5.5') {
    return Array.from({ length: 5 }, (_, i) =>
      g1SpecEntry('[data-g1-media="5.5-' + i + '"]', block.en + ' · Card ' + (i + 1), '1800 × 1080', '', 'SOP', false));
  }
  if (id === '5.6') {
    return Array.from({ length: 3 }, (_, i) =>
      g1SpecEntry('[data-g1-media="5.6-' + i + '"]', block.en + ' · Slide ' + (i + 1), '2400 × 1200', '', 'SOP', false));
  }
  if (id === '5.8') {
    const specs = [
      g1SpecEntry('[data-g1-media="5.8-0"]', block.en + ' · Wide card', '2400 × 1068', '', 'SOP', false),
      g1SpecEntry('[data-g1-media="5.8-2"]', block.en + ' · Narrow card', '2400 × 1068', '', 'SOP', false),
    ];
    for (let i = 0; i < 4; i += 1) {
      specs.push(g1SpecEntry('[data-g1-media="5.8-icon-' + i + '"]', 'Voice icon #' + (i + 1), '72 × 72', '72 × 72', 'Icon', true));
    }
    return specs;
  }
  if (id === '6.1') {
    const specs = [
      g1SpecEntry('[data-g1-media="6.1-overview"]', 'In the box · Overview (box_overview)', '1200 × 1200', '1200 × 1200', 'SOP', false),
    ];
    for (let i = 0; i < 15; i += 1) {
      specs.push(g1SpecEntry('[data-g1-media="6.1-' + i + '"]', 'In the box · Thumbnail #' + (i + 1), '600 × 600', '600 × 600', 'SOP', true));
      specs.push(g1SpecEntry('[data-g1-media="6.1-large-' + i + '"]', 'In the box · Large preview #' + (i + 1), '1200 × 1200', '1200 × 1200', 'SOP', false));
    }
    return specs;
  }
  return block.sizes.map((size, index) => {
    const sel = '[data-g1-media="' + block.id + '-' + index + '"]';
    return g1SpecEntry(
      sel,
      block.en + ' · ' + size.name,
      g1CmsPair(size.sopD),
      g1CmsPair(size.sopM),
      block.layout === 'pin' || block.layout === 'reveal' ? 'MP4 / SOP' : 'SOP',
      /logo|thumb|Column image/i.test(size.name),
    );
  }).filter(spec => spec.pc);
}

function g1CmsJumpBlocks() {
  const byId = new Map(g1CmsBlocks.map(block => [block.id, block]));
  return g1Sections.map(row => byId.get(row.id)).filter(Boolean);
}

function g1CmsConfigs() {
  const byId = new Map(g1CmsBlocks.map(block => [block.id, block]));
  return g1Sections.map(row => {
    const block = byId.get(row.id);
    if (!block) return null;
    return {
      id: row.tagId,
      jumpLabel: row.jump,
      sel: '#' + g1CmsId(block),
      name: row.tagName,
      meta: row.theme,
      req: true,
      specs: g1CmsSpecs(block),
      cms: block,
    };
  }).filter(Boolean);
}

const g1SlotViMap = {
  'Main image': 'Ảnh chính',
  'Thumbnail': 'Ảnh nhỏ',
  'Banner': 'Banner',
  'Tiles 1, 3, 8, 9': 'Ô 1, 3, 8, 9',
  'Tile 2': 'Ô 2 (dọc)',
  'Tiles 4, 5': 'Ô 4, 5',
  'Tiles 6, 7': 'Ô 6, 7',
  'Channel logo': 'Logo kênh',
  'Logo': 'Logo báo',
  'Video or image': 'Video hoặc ảnh',
  'Image or video': 'Ảnh hoặc video',
  'Background video': 'Video nền',
  'Still': 'Ảnh bìa tĩnh',
  'Media': 'Ảnh / Video',
  'Tab image': 'Ảnh tab',
  'Pan image': 'Ảnh trượt ngang',
  'Column image': 'Ảnh cột',
  'Item image': 'Ảnh mục',
  'Card': 'Ảnh thẻ',
  'Slide': 'Ảnh trang',
  'Wide card': 'Thẻ rộng (2 cột)',
  'Narrow card': 'Thẻ hẹp (1 cột)',
  'Large preview': 'Ảnh phóng lớn',
  'Dimension drawing': 'Ảnh sơ đồ kích thước',
};

function g1CellVi(value) {
  if (!value || value === '—') return '—';
  if (Object.hasOwn(g1SlotViMap, value)) return g1SlotViMap[value];
  return String(value)
    .replace(/^same gallery file$/i, 'cùng file gallery')
    .replace(/^same file$/i, 'cùng file')
    .replace(/^See the known shift$/i, 'Bị lệch trên X50 (xem ghi chú)')
    .replace(/^video on tab 1$/i, 'video ở tab 1')
    .replace(/^portrait still if used$/i, 'ảnh dọc nếu dùng')
    .replace(/^portrait, often /i, 'ảnh dọc, thường ')
    .replace(/^portrait$/i, 'ảnh dọc')
    .replace(/^near-square mobile$/i, 'gần vuông trên di động')
    .replace(/^near-square$/i, 'gần vuông')
    .replace(/(\d+)\s*×\s*(\d+)\s+crop/gi, '$1 × $2 (cắt vuông)')
    .replace(/(\d+)\s*×\s*(\d+)\s+or\s+(\d+)\s*×\s*(\d+)/gi, '$1 × $2 hoặc $3 × $4')
    .replace(/(\d+)\s*×\s*(\d+)\s+and\s+(\d+)\s*×\s*(\d+)/gi, '$1 × $2 và $3 × $4')
    .replace(/sample often/gi, 'mẫu thường')
    .replace(/square; variants/gi, 'vuông; biến thể')
    .replace(/\(tiles /gi, '(ô ')
    .replace(/cover (\d+)/gi, 'ảnh bìa $1')
    .replace(/entry dump also lists/gi, 'dump mục cũng ghi')
    .replace(/X50 overlay files are often/gi, 'file overlay X50 thường là');
}

function g1CmsAnswer(block) {
  if (block.id === 'Buy') {
    return {
      en: 'Configured in Theme Editor section Thông tin sản phẩm Dreame (main-product-dreame). Gallery uses Product Media (1:1, SOP ≥1600×1600), swatches use variant images, promo blocks use DealEasy (gift-with-product & bogo-banner), notice uses custom.pdp_notice (empty on X50), and complementary products come from Shopify Search & Discovery (max 4, not custom.pdp_accessories).',
      vi: 'Cấu hình trong section Theme Editor Thông tin sản phẩm Dreame (main-product-dreame). Gallery lấy từ Media sản phẩm (1:1, SOP ≥1600×1600), màu dùng ảnh biến thể, quà tặng dùng DealEasy (gift-with-product & bogo-banner), lưu ý dùng custom.pdp_notice (X50 đang trống), mua kèm lấy từ Shopify Search & Discovery (tối đa 4, không dùng custom.pdp_accessories).',
    };
  }
  if (block.id === 'Menu') {
    return {
      en: 'Section Menu sản phẩm (mc-product-tabbar). Menu items are generated automatically from each non-empty mc-product-content section’s Menu label; left label comes from custom.card_title (fallback: product title). Empty sections drop off automatically.',
      vi: 'Section Menu sản phẩm (mc-product-tabbar). Các mục menu tự sinh theo nhãn Menu của từng section mc-product-content có nội dung; nhãn trái lấy từ custom.card_title (trống thì lấy tên sản phẩm). Section trống tự ẩn khỏi menu.',
    };
  }
  if (block.id === 'Reviews') {
    return {
      en: 'Section Đánh giá khách hàng (mc-product-reviews), powered directly by the Judge.me widget — no product metafield to fill.',
      vi: 'Section Đánh giá khách hàng (mc-product-reviews), lấy trực tiếp từ widget Judge.me — không có metafield sản phẩm cần điền.',
    };
  }
  const extraEn = (block.id === '6.1'
    ? ' Overview image uses custom.box_overview and title uses custom.box_overview_title (not [PDP] Trọn bộ sản phẩm).'
    : block.id === '6.2'
      ? ' Uses one custom.flagship_spec_sheet entry (not custom.specifications).'
      : '');
  const extraVi = (block.id === '6.1'
    ? ' Ảnh tổng dùng custom.box_overview, tên ảnh tổng dùng custom.box_overview_title (không dùng [PDP] Trọn bộ sản phẩm).'
    : block.id === '6.2'
      ? ' Dùng 1 mục custom.flagship_spec_sheet (không dùng danh sách custom.specifications).'
      : '');
  const sharedEn = block.mo && block.mo !== '—' ? ' Always choose Add entry if another product references the existing entry.' : '';
  const sharedVi = block.mo && block.mo !== '—' ? ' Nếu mục đã có sản phẩm khác dùng chung, bấm Add entry tạo mục riêng — không sửa đè.' : '';
  return {
    en: 'Add in Shopify Admin → Product → Metafields → ' + block.metaLabel + ' (' + block.meta + '). ' + block.entryEn + ' Leave empty to hide this block.' + extraEn + sharedEn,
    vi: 'Thêm tại Shopify Admin → Sản phẩm → Metafields → ' + block.metaLabel + ' (' + block.meta + '). ' + block.entryVi + ' Bỏ trống thì khối tự ẩn.' + extraVi + sharedVi,
  };
}

function g1CmsErrorRows(block) {
  const rows = [];
  for (const key of block.errors || []) {
    const value = g1CmsErrors[key];
    if (Array.isArray(value)) rows.push(...value);
    else if (value) rows.push(value);
  }
  return rows;
}

function g1CmsCode(text) {
  const code = g1Node('code', text);
  code.translate = false;
  return code;
}

function g1PickerKeyForBlock(blockId) {
  const row = g1Sections.find(r => r.id === blockId);
  return (row ? row.tagId : blockId).toLowerCase();
}

function g1CmsDetails(block, panel) {
  panel.replaceChildren();
  const teams = g1Node('div', '', 'g3-fields__teams');
  teams.setAttribute('role', 'group');
  const content = g1Node('div', '', 'g3-fields__content g3-section-fields__content');
  const design = g1Node('div');
  const text = g1Node('div');
  const identity = [
    ['Theme Editor tab', 'Tab Theme Editor', g1Bi(block.themeEn, block.themeVi, 'span')],
    ['Block', 'Tên khối', g1Live(block.block, 'span')],
    ['Liquid file', 'File khối', g1CmsCode(block.liquid)],
    ['Metafield', 'Metafield', g1Live(block.metaLabel, 'span')],
    ['Metafield key', 'Mã metafield', block.meta && block.meta !== '—' ? g1CmsCode(block.meta) : g1Live('—', 'span')],
    ['Metaobject', 'Metaobject', block.mo && block.mo !== '—' ? g1CmsCode(block.mo) : g1Live(block.moLabel || '—', 'span')],
    ['Entry count', 'Số mục', g1Bi(block.countEn, block.countVi, 'span')],
    ['Numbering rule', 'Quy tắc đánh số', g1Bi(block.entryEn, block.entryVi, 'span')],
  ];
  function buildIdentityGrid() {
    const dl = g1Node('dl', '', 'g1-cms-identity');
    for (const [en, vi, valueNode] of identity) {
      const item = g1Node('div', '', 'g1-cms-identity__item');
      item.append(g1Bi(en + ':', vi + ':', 'dt'));
      const dd = g1Node('dd');
      dd.append(valueNode.cloneNode(true));
      item.append(dd);
      dl.append(item);
    }
    return dl;
  }
  const answer = g1CmsAnswer(block);
  const lead = g1Bi(answer.en, answer.vi, 'p', 'g1-cms-answer');
  design.append(lead.cloneNode(true), buildIdentityGrid());
  text.append(lead, buildIdentityGrid());
  design.append(g1Bi(g1CmsHow.crop.en, g1CmsHow.crop.vi, 'p', 'g1-order-note'));
  if (block.knownEn) design.append(g1Bi(block.knownEn, block.knownVi, 'p', 'g1-cms-warn'));
  if (block.sizes.length) {
    const table = g1Node('table');
    const head = table.createTHead().insertRow();
    for (const [en, vi] of [
      ['Slot', 'Ô'],
      ['SOP desktop', 'SOP máy tính'],
      ['SOP mobile', 'SOP điện thoại'],
      ['On X50, desktop', 'X50 máy tính'],
      ['On X50, mobile', 'X50 điện thoại'],
      ['Frame desktop', 'Khung máy tính'],
      ['Frame mobile', 'Khung điện thoại'],
    ]) head.append(g1Bi(en, vi, 'th'));
    const body = table.createTBody();
    for (const size of block.sizes) {
      const row = body.insertRow();
      for (const value of [size.name, size.sopD, size.sopM, size.x50D, size.x50M, size.frameD, size.frameM]) {
        const raw = value || '—';
        row.insertCell().append(g1Bi(raw, g1CellVi(raw), 'span'));
      }
    }
    design.append(table);
    for (const size of block.sizes) {
      if (size.noteEn) design.append(g1Bi(size.noteEn, size.noteVi, 'p', 'g1-order-note'));
    }
  } else design.append(g1Bi('No image on this block.', 'Khối này không có ảnh.', 'p'));

  const imageFields = (block.fields || []).filter(field => field.team === 'design');
  const textFields = (block.fields || []).filter(field => field.team === 'content');
  function fieldTable(fields) {
    const table = g1Node('table');
    const head = table.createTHead().insertRow();
    for (const [en, vi] of [['Field', 'Ô'], ['Code', 'Mã'], ['Required', 'Bắt buộc'], ['What it does', 'Dùng để']]) {
      head.append(g1Bi(en, vi, 'th'));
    }
    const body = table.createTBody();
    for (const field of fields) {
      const row = body.insertRow();
      row.insertCell().append(g1Live(field.label, 'span'));
      row.insertCell().append(g1CmsCode(field.code));
      row.insertCell().append(g1Bi(field.req ? 'Yes' : 'No', field.req ? 'Có' : 'Không'));
      row.insertCell().append(g1Bi(field.doesEn, field.doesVi));
    }
    return table;
  }
  if (imageFields.length) design.append(fieldTable(imageFields));
  text.append(g1Bi(g1CmsHow.add.en, g1CmsHow.add.vi, 'p'));
  text.append(g1Bi(g1CmsHow.empty.en, g1CmsHow.empty.vi, 'p', 'g1-order-note'));
  text.append(g1Bi(g1CmsHow.headings.en, g1CmsHow.headings.vi, 'p', 'g1-order-note'));
  text.append(g1Bi(g1CmsHow.staleMc.en, g1CmsHow.staleMc.vi, 'p', 'g1-order-note'));
  if (block.settingsEn) text.append(g1Bi(block.settingsEn, block.settingsVi, 'p'));
  if (textFields.length) text.append(fieldTable(textFields));
  else text.append(g1Bi('No text field on the product for this block.', 'Khối này không có ô chữ trên sản phẩm.', 'p'));

  const errors = g1CmsErrorRows(block);
  if (errors.length) {
    text.append(g1Bi('Common mistakes that still apply', 'Lỗi hay gặp, vẫn đúng', 'h3'));
    const table = g1Node('table');
    const head = table.createTHead().insertRow();
    for (const [en, vi] of [['What you see', 'Thấy gì'], ['Why', 'Vì sao'], ['Fix', 'Sửa thế nào']]) head.append(g1Bi(en, vi, 'th'));
    const body = table.createTBody();
    for (const error of errors) {
      const row = body.insertRow();
      row.insertCell().append(g1Bi(error.enSee, error.viSee));
      row.insertCell().append(g1Bi(error.enWhy, error.viWhy));
      row.insertCell().append(g1Bi(error.enFix, error.viFix));
    }
    text.append(table);
  }
  if (block.knownEn) text.append(g1Bi(block.knownEn, block.knownVi, 'p', 'g1-cms-warn'));

  const buttons = {};
  function select(team) {
    buttons.design.setAttribute('aria-pressed', String(team === 'design'));
    buttons.content.setAttribute('aria-pressed', String(team === 'content'));
    design.hidden = team !== 'design';
    text.hidden = team !== 'content';
  }
  for (const [role, en, vi, pane] of [
    ['design', 'Design', 'Thiết kế', design],
    ['content', 'Content', 'Nội dung', text],
  ]) {
    const button = g1Node('button');
    button.type = 'button';
    button.append(g1Bi(en, vi, 'span'), g1Bi(role === 'design' ? 'Images & video' : 'Text fields', role === 'design' ? 'Ảnh và video' : 'Ô chữ', 'strong'));
    button.addEventListener('click', () => select(role));
    buttons[role] = button;
    teams.append(button);
    content.append(pane);
  }
  select(new URLSearchParams(location.search).get('team') === 'content' ? 'content' : 'design');

  const footer = g1Node('div', '', 'g3-fields__footer');
  const open = g1Node('button', '', 'g3-fields__reveal');
  open.type = 'button';
  open.append(g1Bi('Shopify fields', 'Trường Shopify'));
  open.addEventListener('click', () => g1FieldBrowser.open(g1PickerKeyForBlock(block.id)));
  const source = g1Node('a');
  source.href = g1CmsProduct;
  source.target = '_blank';
  source.rel = 'noopener';
  source.append(g1Bi('Live X50 Ultra', 'X50 Ultra đang bán'));
  footer.append(open, source);
  panel.append(teams, content, footer);
  g1RefreshCmsLanguage();
}

function g1MountCmsDetails() {
  const rows = new Map(g1Sections.map(row => [row.id, row]));
  for (const block of g1CmsJumpBlocks()) {
    const row = rows.get(block.id);
    const heading = row && document.getElementById('sec-' + row.tagId.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    if (!heading) continue;
    const button = g1Node('button', '', 'g3-section-toggle');
    button.type = 'button';
    button.id = heading.id + '-toggle';
    button.setAttribute('aria-expanded', 'false');
    const content = g1Node('span', '', 'hb-sec-tag__inner');
    for (const side of heading.firstElementChild.children) {
      const span = g1Node('span', '', side.className);
      span.append(...side.childNodes);
      content.append(span);
    }
    const arrow = g1Node('span', '', 'g3-section-toggle__chevron');
    arrow.setAttribute('aria-hidden', 'true');
    content.lastElementChild.append(g1Bi('Details', 'Chi tiết', 'span', 'g3-section-toggle__label'), arrow);
    button.append(content);
    heading.classList.add('g3-section-heading');
    heading.replaceChildren(button);
    const panel = g1Node('section', '', 'g3-section-fields');
    panel.id = heading.id + '-details';
    panel.hidden = true;
    panel.setAttribute('aria-labelledby', button.id);
    button.setAttribute('aria-controls', panel.id);
    heading.after(panel);
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.g3-section-toggle[aria-expanded="true"]').forEach(other => {
        if (other === button) return;
        other.setAttribute('aria-expanded', 'false');
        const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
        if (otherPanel) otherPanel.hidden = true;
      });
      button.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
      if (!open) g1CmsDetails(block, panel);
    });
  }
}

function g1CmsTable() {
  const table = document.getElementById('g1-media-table');
  table.replaceChildren();
  const head = table.createTHead().insertRow();
  for (const [en, vi] of [
    ['ID', 'Mã'],
    ['Block', 'Khối'],
    ['Slot', 'Ô'],
    ['SOP desktop', 'SOP máy tính'],
    ['SOP mobile', 'SOP điện thoại'],
    ['X50 desktop', 'X50 máy tính'],
    ['X50 mobile', 'X50 điện thoại'],
    ['Frame desktop', 'Khung máy tính'],
    ['Frame mobile', 'Khung điện thoại'],
  ]) {
    head.append(g1Bi(en, vi, 'th'));
  }
  const rowById = new Map(g1Sections.map(r => [r.id, r]));
  const body = table.createTBody();
  for (const block of g1CmsJumpBlocks()) {
    const secRow = rowById.get(block.id);
    const blockEn = secRow?.tagName || block.en;
    const blockVi = secRow?.tagNameVi || block.vi;
    for (const size of block.sizes) {
      const row = body.insertRow();
      row.insertCell().textContent = block.id;
      row.insertCell().append(g1Bi(blockEn, blockVi, 'span'));
      row.insertCell().append(g1Bi(size.name, g1CellVi(size.name), 'span'));
      for (const value of [size.sopD, size.sopM, size.x50D, size.x50M, size.frameD, size.frameM]) {
        const raw = value || '—';
        row.insertCell().append(g1Bi(raw, g1CellVi(raw), 'span'));
      }
    }
  }
}

function g1RegisterCmsLanguage() {
  for (const row of g1Sections) {
    if (row.tagName && row.tagNameVi) handbookVietnamese[row.tagName] = row.tagNameVi;
    if (row.theme && row.themeVi) handbookVietnamese[row.theme] = row.themeVi;
    if (row.jump && row.jumpVi) handbookVietnamese[row.jump] = row.jumpVi;
    if (row.tagId && row.tagName && row.tagNameVi) {
      handbookVietnamese[row.tagId + ' · ' + row.tagName] = row.tagId + ' · ' + row.tagNameVi;
    }
  }
  for (const block of g1CmsBlocks) {
    handbookVietnamese[block.en] = block.vi;
    handbookVietnamese[block.id + ' · ' + block.en] = block.id + ' · ' + block.vi;
    if (block.themeEn && block.themeVi) handbookVietnamese[block.themeEn] = block.themeVi;
  }
  Object.assign(handbookVietnamese, {
    'In template': 'Trong template',
    'Menu': 'Menu',
    'Reviews': 'Đánh giá',
    'SOP upload': 'Cỡ SOP',
    'SOP upload · SOP': 'Cỡ SOP',
    'SOP upload · 1:1': 'Cỡ SOP · 1:1',
    'SOP upload · Crop': 'Cỡ SOP · Cắt vuông',
    'SOP upload · YouTube': 'YouTube',
    'SOP upload · Logo': 'Cỡ SOP · Logo',
    'SOP upload · MP4': 'Cỡ SOP · MP4',
    'SOP upload · MP4 / SOP': 'Cỡ SOP · MP4 / Ảnh',
    'SOP upload · Icon': 'Icon',
    'Click to copy the SOP upload size': 'Bấm để chép cỡ SOP',
    'Flagship reference sizes': 'Cỡ ảnh Flagship',
    'SOP size is the upload target. X50 is the file on the live product. Frame is the measured render. The theme crops to the frame.': 'SOP là cỡ nên tải lên. X50 là file đang dùng. Khung là kích thước đã đo lúc render. Theme cắt theo khung.',
    'Checked against the live Flagship template on': 'Đối chiếu template Flagship ngày',
    'Legacy US order': 'Thứ tự US cũ',
    'Menu sản phẩm': 'Menu sản phẩm',
    'Đánh giá khách hàng': 'Đánh giá khách hàng',
    'What to enter': 'Cần nhập gì',
    'Buy box · Variant swatch': 'Buy box · Ảnh màu biến thể',
    'Compare · Dreame (hover video)': 'So sánh · Dreame (video hover)',
    'Compare · Others (hover video)': 'So sánh · Hãng khác (video hover)',
    'Compare · Dreame still': 'So sánh · Ảnh bìa Dreame',
    'Compare · Others still': 'So sánh · Ảnh bìa Hãng khác',
    'In the box · Overview (box_overview)': 'Trong hộp · Ảnh tổng (box_overview)',
    'Highlight icon 1': 'Icon nổi bật 1',
    'Highlight icon 2': 'Icon nổi bật 2',
    'Image card grid · Wide card': 'Lưới thẻ ảnh · Thẻ rộng (2 cột)',
    'Image card grid · Narrow card': 'Lưới thẻ ảnh · Thẻ hẹp (1 cột)',
  });
  for (let i = 1; i <= 15; i += 1) {
    handbookVietnamese['Buy box · Gallery #' + i] = 'Buy box · Ảnh gallery #' + i;
    handbookVietnamese['Feature grid · Tile ' + i] = 'Lưới tính năng nổi bật · Ô ' + i;
    handbookVietnamese['Feature grid · Tile 2 (tall)'] = 'Lưới tính năng nổi bật · Ô 2 (dọc)';
    handbookVietnamese['Expert video #' + i + ' (YouTube)'] = 'Video chuyên gia #' + i + ' (YouTube)';
    handbookVietnamese['Channel logo #' + i] = 'Logo kênh #' + i;
    handbookVietnamese['Press logo #' + i] = 'Logo báo #' + i;
    handbookVietnamese['Tabbed media 1 · Tab ' + i] = 'Media dạng tab 1 · Tab ' + i;
    handbookVietnamese['Tabbed media 2 · Tab ' + i] = 'Media dạng tab 2 · Tab ' + i;
    handbookVietnamese['Two columns · Column ' + i] = 'Ảnh + chữ 2 cột · Cột ' + i;
    handbookVietnamese['Accordion media 1 · Item ' + i] = 'Accordion media 1 · Mục ' + i;
    handbookVietnamese['Accordion media 2 · Item ' + i] = 'Accordion media 2 · Mục ' + i;
    handbookVietnamese['Image card carousel · Card ' + i] = 'Carousel thẻ ảnh · Thẻ ' + i;
    handbookVietnamese['Scroll media · Slide ' + i] = 'Media cuộn · Trang ' + i;
    handbookVietnamese['Voice icon #' + i] = 'Icon trợ lý ảo #' + i;
    handbookVietnamese['In the box · Thumbnail #' + i] = 'Trong hộp · Ảnh nhỏ #' + i;
    handbookVietnamese['In the box · Large preview #' + i] = 'Trong hộp · Ảnh lớn #' + i;
  }
  for (const block of g1CmsBlocks) {
    for (const size of block.sizes) {
      handbookVietnamese[block.en + ' · ' + size.name] = block.vi + ' · ' + g1CellVi(size.name);
    }
  }
}

function g1RebuildJump() {
  const select = document.getElementById('hb-jump');
  if (!select) return;
  const currentValue = select.value;
  const vi = g1CmsLang() === 'vi';
  select.querySelectorAll('optgroup').forEach(node => node.remove());
  [...select.options].forEach(opt => {
    if (opt.value && !opt.hasAttribute('data-hb-extra')) opt.remove();
  });
  const extra = select.querySelector('[data-hb-extra]');
  for (const row of g1Sections) {
    const opt = document.createElement('option');
    opt.value = 'sec-' + row.tagId.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    opt.textContent = vi ? row.jumpVi : row.jump;
    opt.translate = false;
    select.insertBefore(opt, extra);
  }
  if (currentValue) select.value = currentValue;
}

function g1MountCmsHandbook() {
  const stage = document.getElementById('g1-preview');
  const seen = new Set();
  for (const block of g1CmsJumpBlocks()) {
    g1CmsGroup(stage, block, seen);
    const render = g1CmsRenderers[block.layout];
    if (render) stage.append(render(block));
  }
  mountG1Controls(stage);
  g1CmsTable();
  const date = document.getElementById('g1-audit-date');
  date.dateTime = '2026-12-04';
  date.textContent = '04/12/2026';
  g1RegisterCmsLanguage();
  const configs = g1CmsConfigs();
  initHandbook(configs);
  try {
    const browser = prepareG1CmsFieldBrowser(configs);
    window.g1FieldBrowser = initG3ShopifyFields(browser.sections, {
      sectionData: browser.sectionData,
      defaultSection: '1.1',
      previewStylesheet: '/g1/guide.css',
      mountControls: mountG1Controls,
      sourceURL: g1CmsProduct,
      exampleHeading: 'What to enter',
      inline: false,
    });
  } catch (error) {
    const note = document.createElement('p');
    note.id = 'g1-boot-error';
    note.textContent = String(error && error.stack || error);
    document.body.prepend(note);
  }
  g1RebuildJump();
  document.addEventListener('hb-language-change', g1RebuildJump);
  g1MountCmsDetails();
  document.querySelector('[data-g3-open-fields]')?.addEventListener('click', event => {
    const current = document.getElementById('hb-jump')?.value;
    const row = g1Sections.find(r => ('sec-' + r.tagId.toLowerCase().replace(/[^a-z0-9]+/g, '-')) === current);
    event.stopImmediatePropagation();
    g1FieldBrowser.open(row ? row.tagId.toLowerCase() : '1.1');
  }, true);
  document.addEventListener('hb-language-change', g1RefreshCmsLanguage);
  g1RefreshCmsLanguage();
}
