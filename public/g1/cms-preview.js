'use strict';

const g1CmsProduct = 'https://dreametech.com.vn/products/robot-hut-bui-hieu-dreame-model-x50-ultra-mau-den';

const g1CmsTabs = [
  ['1', 'Tổng quan', '1. Tổng quan', '1.1'],
  ['2', 'Vượt chướng ngại vật', '2. Vượt chướng ngại vật', '2.1'],
  ['3', 'Làm sạch mạnh mẽ', '3. Làm sạch mạnh mẽ', '3.1'],
  ['4', 'Trạm sạc đa năng', '4. Trạm sạc đa năng', '4.1'],
  ['5', 'Thông minh', '5. Thông minh', '5.1'],
  ['6', 'Phụ kiện & Thông số', '6. Phụ kiện & Thông số', '6.1'],
  ['reviews', 'Đánh giá', 'Đánh giá', 'Reviews'],
];

const g1EditorSections = {
  buy: 'Thông tin sản phẩm Dreame',
  menu: 'Menu sản phẩm',
  desc: 'Mô tả (khi chưa có nội dung flagship)',
  1: '1. Tổng quan',
  2: '2. Vượt chướng ngại vật',
  3: '3. Làm sạch mạnh mẽ',
  4: '4. Trạm sạc đa năng',
  5: '5. Thông minh',
  6: '6. Phụ kiện & Thông số',
  reviews: 'Đánh giá khách hàng',
  meta: 'Product metafields',
};

const g1SchemaBlocks = [
  ['g1-schema-title', 'Tên sản phẩm'],
  ['g1-schema-rating', 'Đánh giá'],
  ['g1-schema-price', 'Giá'],
  ['g1-schema-gift', 'gift-with-product'],
  ['g1-schema-bogo', 'bogo-banner'],
  ['g1-schema-description', 'Mô tả sản phẩm', true],
  ['g1-schema-notice', 'Lưu ý sản phẩm'],
  ['g1-schema-variant', 'Lựa chọn phiên bản'],
  ['g1-schema-accessories', 'Sản phẩm mua kèm'],
  ['g1-schema-buttons', 'Nút mua hàng'],
  ['g1-schema-services', 'Chính sách bán hàng'],
  ['g1-schema-share', 'Chia sẻ'],
];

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

function g1CmsFrame(desktop, mobile, label) {
  const frame = g1Node('div', '', 'g1-slot__frame g1-frame');
  frame.style.setProperty('--g1-us-desktop-ratio', g1CmsRatio(desktop) || '16/9');
  frame.style.setProperty('--g1-us-mobile-ratio', g1CmsRatio(mobile) || g1CmsRatio(desktop) || '16/9');
  frame.append(g1Bi(label || 'Upload frame', label || 'Khung tải ảnh', 'span'));
  return frame;
}

function g1CmsPicture(asset, slotId, desktop, mobile) {
  if (!asset) return g1CmsFrame(desktop, mobile, 'Reference file missing');
  const media = g1MediaElement(asset, slotId);
  media.classList.add('g1-frame');
  const desk = g1CmsRatio(desktop);
  const mob = g1CmsRatio(mobile);
  if (desk) media.style.setProperty('--g1-us-desktop-ratio', desk);
  if (mob) media.style.setProperty('--g1-us-mobile-ratio', mob);
  return media;
}

function g1CmsHeading(text) {
  return g1Live(text, 'h2', 'g3-group-heading');
}

function g1CmsBlock(block) {
  const section = g1Node('section', '', 'g3 g3-section g1-block');
  section.id = g1CmsId(block);
  if (block.layout === 'hero') section.className = 'g3 g3-hero g1-block g1-cms-hero';
  if (['box', 'spec', 'models', 'remarks', 'faq', 'reviews', 'cards', 'carousel'].includes(block.layout)) {
    section.classList.add('g3-light-panel');
  }
  return section;
}

function g1CmsBuy(block) {
  const section = g1CmsBlock(block);
  section.classList.add('g3-light-panel', 'guide-buybox');
  const inner = g1Node('div', '', 'g3-wrap guide-buybox__inner');
  const column = g1Node('div', '', 'guide-gallery-column');
  column.append(g1Live('Dreame › Nhà có thú cưng › Robot hút bụi lau sàn chuyên dụng Dreame X50 Ultra', 'p', 'g1-crumb'));
  const gallery = g1Switcher((g1Media[2] || []).slice(0, 6).map((asset, index) => ({
    asset, label: asset.label, index,
  })), 'buy', true);
  gallery.id = 'g1-buy-gallery';
  column.append(gallery);
  const buy = g1Node('div', '', 'g1-buy');
  const title = g1Live('Robot hút bụi lau sàn chuyên dụng Dreame X50 Ultra', 'h1');
  title.id = 'g1-schema-title';
  buy.append(title);
  const rating = g1Node('p', '', 'g1-buy__rating');
  rating.id = 'g1-schema-rating';
  rating.append(g1Live('★★★★★ '), g1Bi('Write a review', 'Viết đánh giá', 'span'));
  buy.append(rating);
  const price = g1Node('p', '', 'g1-buy__price');
  price.id = 'g1-schema-price';
  price.append(g1Live('21.990.000đ', 'span'), g1Live('39.990.000đ', 's'), g1Live('Giảm 45%', 'span', 'g1-buy__off'));
  buy.append(price);
  const gift = g1Node('div', '', 'g1-cms-gift');
  gift.id = 'g1-schema-gift';
  gift.append(g1Live('Buy 1, get a free gift!', 'p'));
  gift.append(g1Live('[HÀNG TẶNG] Nước lau sàn chuyên dụng Dreame', 'p'));
  gift.append(g1Live('Free 3.990.000đ', 'p'));
  buy.append(gift);
  const bogo = g1Live('Buy 1, get 1 — DealEasy BOGO', 'p', 'g1-cms-app');
  bogo.id = 'g1-schema-bogo';
  buy.append(bogo);
  const disabledDesc = g1Node('span');
  disabledDesc.id = 'g1-schema-description';
  disabledDesc.hidden = true;
  buy.append(disabledDesc);
  const notice = g1Bi('Notice is hidden on X50 because [PDP] Lưu ý is empty.', 'Lưu ý đang ẩn trên X50 vì [PDP] Lưu ý trống.', 'p', 'g1-cms-muted');
  notice.id = 'g1-schema-notice';
  buy.append(notice);
  const option = g1Live('Màu: Đen', 'h2', 'g1-buy__label');
  option.id = 'g1-schema-variant';
  buy.append(option);
  const swatches = g1Node('div', '', 'g1-cms-swatches');
  (g1Media[2] || []).slice(0, 2).forEach((asset, index) => {
    const button = g1Node('button', '', 'g1-cms-swatch');
    button.type = 'button';
    button.append(g1CmsPicture(asset, 'buy-swatch-' + index, '80 × 80', '80 × 80'));
    button.setAttribute('aria-pressed', String(index === 0));
    swatches.append(button);
  });
  buy.append(swatches);
  const together = g1Live('Thường được mua cùng', 'h2', 'g1-buy__label');
  together.id = 'g1-schema-accessories';
  buy.append(together);
  buy.append(g1Live('Nước lau sàn chuyên dụng Dreame · 258.300đ', 'p'));
  buy.append(g1Bi('Up to 4 complementary products. Not a product metafield.', 'Tối đa 4 sản phẩm bổ trợ. Không phải metafield sản phẩm.', 'p', 'g1-cms-muted'));
  const actions = g1Node('div', '', 'g1-buy__actions');
  actions.id = 'g1-schema-buttons';
  actions.append(g1Live('THÊM VÀO GIỎ', 'span', 'g1-btn'), g1Live('MUA NGAY', 'span', 'g1-btn g1-btn--solid'));
  buy.append(actions);
  const services = g1Node('ul', '', 'g1-services g1-cms-services');
  services.id = 'g1-schema-services';
  for (const [title, sub] of [
    ['Bảo hành chính hãng', '24 tháng, hỗ trợ toàn quốc'],
    ['Giao hàng miễn phí', 'Đối tác vận chuyển uy tín'],
    ['Chính sách đổi mới trong 30 ngày', 'Quy trình đổi mới nhanh chóng, thuận tiện.'],
    ['Hỗ trợ tận tâm', '9:00–18:00 · 1900 299 236'],
  ]) {
    const item = g1Node('li');
    item.append(g1Live(title, 'strong'), g1Live(sub, 'span'));
    services.append(item);
  }
  buy.append(services);
  const share = g1Node('p', '', 'g1-cms-share');
  share.id = 'g1-schema-share';
  for (const name of ['Facebook', 'TikTok', 'Instagram', 'Shopee']) share.append(g1Live(name, 'span'));
  buy.append(share);
  const sticky = g1Node('div', '', 'g1-cms-sticky-buy');
  sticky.append(g1Bi('Buy bar on scroll', 'Thanh mua khi cuộn', 'span'));
  sticky.append(g1Live('21.990.000đ', 'strong'));
  sticky.append(g1Live('Thêm vào giỏ', 'span', 'g1-btn'));
  sticky.append(g1Live('Mua ngay', 'span', 'g1-btn g1-btn--solid'));
  buy.append(sticky);
  inner.append(column, buy);
  section.append(inner);
  return section;
}

function g1CmsMenu(block) {
  const section = g1CmsBlock(block);
  const navWrap = g1Node('div', '', 'g3-nav-section');
  navWrap.dataset.hbStickyNav = '';
  const nav = g1Node('nav', '', 'g3 g3-nav');
  nav.setAttribute('aria-label', 'Product sections');
  const bar = g1Node('div', '', 'g3-wrap g3-nav__inner');
  const title = g1Node('a', '', 'g3-nav__brand');
  title.href = '#g1-1-1';
  title.append(g1Live('X50 Ultra'));
  const toggle = g1Node('button', '⌄', 'g3-nav__toggle');
  toggle.type = 'button';
  toggle.dataset.g3NavToggle = '';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'g1-nav-links');
  const links = g1Node('div', '', 'g3-nav__links');
  links.id = 'g1-nav-links';
  for (const [, vi, , target] of g1CmsTabs) {
    const link = g1Node('a');
    link.href = '#' + g1CmsId({ id: target });
    link.append(g1Live(vi));
    links.append(link);
  }
  bar.append(title, toggle, links);
  nav.append(bar);
  navWrap.append(nav);
  section.append(navWrap);
  section.append(g1Bi(
    'Theme Editor name: Menu sản phẩm. The left label is custom.card_title. On X50 that value is X50 Ultra. The seventh menu item is Đánh giá, the menu label of the section Đánh giá khách hàng.',
    'Tên trong Theme Editor: Menu sản phẩm. Nhãn trái là custom.card_title. X50 đang là X50 Ultra. Mục menu thứ bảy là Đánh giá, nhãn menu của section Đánh giá khách hàng.',
    'p',
    'g1-cms-muted g3-wrap',
  ));
  return section;
}

function g1CmsHero(block) {
  const section = g1CmsBlock(block);
  const scene = g1Node('div', '', 'g3-hero__scene');
  scene.append(g1CmsPicture(g1CmsAsset('4-0'), '1.1-0', '1440 × 600', '390 × 599'));
  const copy = g1Node('div', '', 'g3-wrap g3-hero__copy');
  copy.append(g1Live('Dreame X50 Ultra', 'h2'));
  copy.dataset.g3Field = 'custom.media_banners.title';
  const text = g1Live('Nâng tầm làm sạch,\nchinh phục mọi không gian bên dưới', 'p');
  text.dataset.g3Field = 'custom.media_banners.text';
  copy.append(text);
  scene.append(copy);
  section.append(scene);
  return section;
}

function g1CmsBento(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const titles = [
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
  const frames = [
    ['349 × 293', '350 × 525'],
    ['422 × 543', '350 × 525'],
    ['349 × 293', '350 × 525'],
    ['349 × 233', '350 × 525'],
    ['349 × 233', '350 × 525'],
    ['349 × 171', '350 × 525'],
    ['349 × 171', '350 × 525'],
    ['349 × 293', '350 × 525'],
    ['349 × 293', '350 × 525'],
  ];
  const deck = g1Node('div', '', 'g1-cards g1-bento');
  (g1Media[5] || []).slice(0, 9).forEach((asset, index) => {
    const card = g1Node('article', '', 'g1-card');
    card.append(g1CmsPicture(asset, '1.2-' + index, frames[index][0], frames[index][1]));
    const title = g1Live(titles[index] || asset.label, 'h3');
    title.dataset.g3Field = 'custom.feature_highlights.title';
    card.append(title);
    deck.append(card);
  });
  body.append(deck);
  section.append(body);
  return section;
}

function g1CmsExperts(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Chuyên gia nói gì'));
  const grid = g1Node('div', '', 'g1-expert-grid');
  const cards = [
    ['Max Tech', '1,23 triệu người đăng ký', 'Q8yIdW3uoTE'],
    ['Digital Trends', '1,3 triệu người đăng ký', '39OtFmiLcsM'],
    ['sakitech', '1,4 triệu người đăng ký', '9nuiowaPHzQ'],
  ];
  cards.forEach((card, index) => {
    const article = g1Node('article', '', 'g1-expert-card');
    const assets = g1Media[6] || [];
    if (assets[index * 2]) article.append(g1CmsPicture(assets[index * 2], '1.3-' + index, '640 × 360', '290 × 163'));
    article.append(g1Live(card[0], 'h3'));
    article.append(g1Live(card[1], 'p'));
    const link = g1Node('a', '', 'g1-review-link');
    link.href = 'https://www.youtube.com/watch?v=' + card[2];
    link.append(g1Live('YouTube'));
    article.append(link);
    grid.append(article);
  });
  body.append(grid);
  section.append(body);
  return section;
}

function g1CmsPress(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Được truyền thông tin tưởng'));
  const quotes = [
    'ProLeap sử dụng các chân co giãn nâng khung máy lên, giúp robot vượt qua các bậc nhỏ cao tới 6cm.',
    'Hệ thống ProLeap™ đầu tiên trong ngành giúp vươn tới những tầm cao mới, cùng VersaLift cho gầm thấp.',
    'Robot có thể vượt qua các vật cản nhỏ và những chỗ chênh độ cao nhẹ.',
    'Nhờ Dreame, robot hút bụi giờ đây đã có chân.',
    'Dreame X50 Ultra không để chướng ngại vật cản trở việc làm sạch.',
    'X50 Ultra có thể leo qua các bậc thấp.',
  ];
  const grid = g1Node('div', '', 'g1-press-grid');
  (g1Media[7] || []).slice(0, 6).forEach((asset, index) => {
    const card = g1Node('article', '', 'g3-quote');
    card.append(g1CmsPicture(asset, '1.4-' + index, '400 × 400', '180 × 180'));
    card.append(g1Live(quotes[index] || '', 'p'));
    grid.append(card);
  });
  body.append(grid);
  section.append(body);
  return section;
}

function g1CmsReveal(block) {
  const titles = {
    '2.1': 'Công nghệ vượt chướng ngại vật đầu tiên – cho hiệu quả làm sạch tối ưu.',
    '3.1': 'Tận hưởng không gian làm sạch yên tĩnh, không lo rối tóc',
    '4.1': 'Làm sạch rảnh tay, nhẹ nhàng không áp lực',
    '5.1': 'Làm sạch theo cách của bạn',
  };
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g1-pin g1-cms-reveal');
  body.append(g1CmsPicture(g1CmsAsset(block.mediaKey), block.id + '-0', '1440 × 898', '390 × 748'));
  const copy = g1Node('div', '', 'g1-cms-reveal__copy');
  copy.append(g1Live(titles[block.id] || '', 'h2'));
  body.append(copy);
  section.append(body);
  return section;
}

function g1CmsPin(block) {
  const data = {
    '2.2': ['Chinh phục gờ cao, vận hành êm ái', ['Vượt chướng ngại vật cao tới 6cm', 'Vận hành êm hơn'], '9-0'],
    '2.5': ['Bản đồ 360° thông minh & làm sạch gầm thấp', ['Quét 360°', 'Hạ thấp xuống 89mm'], '11-1'],
  };
  const [heading, tabs, mediaKey] = data[block.id];
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading(heading));
  body.append(g1CmsPicture(g1CmsAsset(mediaKey), block.id + '-0', '1440 × 900', '350 × 197'));
  const row = g1Node('div', '', 'g1-stack');
  for (const tab of tabs) row.append(g1Live(tab, 'h3'));
  body.append(row);
  section.append(body);
  return section;
}

function g1CmsCompare(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const pair = g1Node('div', '', 'g1-compare-pair');
  const cards = [
    ['Với', 'DREAME', 'Vượt qua ngưỡng cửa một lớp cao 4,2cm một cách mượt mà, kết hợp né chướng ngại vật linh hoạt.'],
    ['Với', 'Hãng khác', 'Không thể vượt qua ngưỡng cửa cao 4cm, dễ bị hư hỏng và va chạm với chướng ngại vật.'],
  ];
  cards.forEach((card, index) => {
    const article = g1Node('article', '', 'g1-versus');
    article.append(g1CmsPicture((g1Media[10] || [])[index], '2.3-' + index, '436 × 360', '350 × 280'));
    const badge = g1Node('p', '', 'g1-versus__badge');
    badge.append(g1Live(card[0], 'span'), g1Live(card[1], 'b'));
    article.append(badge, g1Live(card[2], 'p'));
    pair.append(article);
  });
  body.append(pair);
  section.append(body);
  return section;
}

function g1CmsRef(block, key, chip) {
  const asset = g1CmsAsset(key);
  if (chip) {
    const media = g1FeatureMedia(asset, block.id + '-0', chip);
    media.querySelector('[data-g1-media]')?.classList.remove('g1-desktop-art');
    return media;
  }
  const media = g1MediaElement(asset, block.id + '-0');
  media.classList.remove('g1-desktop-art');
  return media;
}

function g1CmsStatChip(value, label, valueFirst) {
  const chip = g1Node('p', '', 'g1-stat-chip');
  const strong = g1Node('strong', value);
  const span = g1Node('span', label);
  chip.append(...(valueFirst ? [strong, span] : [span, strong]));
  return chip;
}

function g1CmsTwoText(title, body, media) {
  const intro = g1Node('div', '', 'g1-twotext');
  const head = g1Node('div', '', 'g1-twotext__head');
  head.append(g1Node('h2', title), g1Node('p', body, 'g1-twotext__desk'));
  intro.append(head, media, g1Node('p', body, 'g1-twotext__mob'));
  return intro;
}

function g1CmsCover(block, key, placement, ...nodes) {
  const wrap = g1CoverCopy(g1CmsAsset(key), block.id + '-0', ...nodes);
  if (placement) wrap.classList.add('g1-cover-copy--' + placement);
  return wrap;
}

function g1CmsSlotScene(block) {
  if (block.id === '2.4') {
    const wrap = g1Node('div', '', 'g3-wrap g1-block__inner g1-us-stack');
    wrap.append(
      g1Node('h2', g1Copy.legs.title, 'g3-group-heading'),
      g1CmsRef(block, '11-0'),
      g1Node('p', g1Copy.legs.body, 'g1-us-lead'),
    );
    return wrap;
  }
  if (block.id === '2.6') {
    const copy = g1Copy.avoid.obstacles;
    return g1CmsTwoText(copy.title, copy.body, g1CmsRef(block, '12-0', g1CmsStatChip(copy.stat, copy.statLabel, true)));
  }
  if (block.id === '2.7') {
    const copy = g1Copy.avoid.light;
    return g1CmsCover(block, '12-1', 'bottom', g1Node('h2', copy.title), g1Node('p', copy.body));
  }
  if (block.id === '3.2') {
    const copy = g1Copy.avoid.turbo;
    const scene = g1Node('div', '', 'g1-us-media-text');
    const text = g1Node('div', '', 'g1-us-media-text__copy');
    text.append(g1Node('h2', copy.title, 'g3-group-heading'), g1Node('p', copy.body));
    scene.append(g1CmsRef(block, '12-3'), text);
    return scene;
  }
  if (block.id === '3.3') {
    const copy = g1Copy.avoid.hair;
    const stats = g1Node('div', '', 'g1-hair-stats');
    for (const [value, label] of copy.stats) stats.append(g1Stat(value, label));
    const hair = g1Node('div', '', 'g1-hair');
    hair.append(g1Node('h2', copy.title), g1CmsRef(block, '12-4', stats), g1Node('p', copy.body));
    return hair;
  }
  if (block.id === '4.2') {
    const copy = g1Copy.dock;
    return g1CmsTwoText(copy.title, copy.body, g1CmsRef(block, '16-1', g1CmsStatChip(copy.stat, copy.statLabel, false)));
  }
  if (block.id === '4.4') {
    const copy = g1Copy.dockFeatures;
    return g1CmsCover(block, '17-7', 'top', g1Node('h2', copy.dirtTitle), g1Node('p', copy.dirtBody));
  }
  if (block.id === '5.2') {
    const copy = g1Copy.carpetApp;
    const follow = g1Node('div', '', 'g1-follow');
    const inner = g1Node('div', '', 'g1-follow__inner');
    inner.append(g1Node('h2', copy.title), g1Node('p', copy.body), g1CmsRef(block, '19-1'));
    follow.append(inner);
    return follow;
  }
  if (block.id === '5.4') {
    return g1CmsCover(block, '20-4', 'start', g1Node('h2', g1Copy.carpetModes.end));
  }
  if (block.id === '5.7') {
    const copy = g1Copy.connected.voice;
    const wrap = g1Node('div', '', 'g3-wrap g1-block__inner g1-us-stack');
    wrap.append(g1Node('h2', copy.title, 'g3-group-heading'), g1Node('p', copy.body, 'g1-us-lead'));
    const icons = g1Node('div', '', 'g1-connected-icons');
    icons.dataset.g1Media = block.id + '-0';
    icons.dataset.g3Media = block.id + '-0';
    (g1Media[23] || []).slice(4, 8).forEach((asset, index) => {
      const item = g1Node('div');
      item.append(g1MediaElement(asset, block.id + '-icon-' + index), g1Node('span', copy.icons[index]));
      icons.append(item);
    });
    wrap.append(icons);
    return wrap;
  }
  const copy = g1Copy.connected.charge;
  const charge = g1Node('div', '', 'g1-charge');
  charge.append(g1Node('h2', copy.title, 'g3-group-heading'), g1Node('p', copy.body, 'g1-us-lead'), g1CmsRef(block, '23-3'));
  const stats = g1Node('div', '', 'g1-statrow g1-statrow--four');
  for (const stat of copy.stats) stats.append(g1Node('p', stat));
  charge.append(stats);
  return charge;
}

function g1CmsSlotView(block) {
  const section = g1CmsBlock(block);
  section.append(g1CmsSlotScene(block));
  const note = g1Node('div', '', 'g3-wrap g1-slot__note');
  note.append(g1Live(block.meta + ' · mục #' + block.entryIndex, 'p', 'g1-slot__kicker'));
  note.append(g1Bi(block.knownEn, block.knownVi, 'p', 'g1-cms-warn'));
  section.append(note);
  return section;
}

function g1CmsTabbed(block) {
  const sets = {
    '3.4': ['Chổi kép, hiệu quả gấp đôi', ['Chổi cao su có lông', 'Chổi cao su TPU'], 13],
    '5.3': ['', ['Nâng miếng lau', 'Làm sạch chuyên sâu', 'Làm sạch thảm', 'Tránh thảm'], 20],
  };
  const [heading, tabs, mediaGroup] = sets[block.id];
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  if (heading) body.append(g1CmsHeading(heading));
  const assets = (g1Media[mediaGroup] || []).slice(0, tabs.length);
  body.append(g1CopyTabs(block.id, assets, tabs.map(title => ({ title, body: '' }))));
  section.append(body);
  return section;
}

function g1CmsPan(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g1-side-reach g1-bleed');
  body.append(g1CmsPicture(g1CmsAsset('14-0'), '3.5-0', '1440 × 1305', '390 × 749'));
  const copy = g1Node('div');
  copy.append(g1Live('Vươn xa hơn với SideReach™', 'h2'));
  copy.append(g1Live('Làm sạch tận góc khuất', 'h3'));
  const stats = g1Node('dl', '', 'g1-sidereach-stats');
  for (const [value, label] of [['100%', 'Độ phủ làm sạch*'], ['99%', 'Độ phủ cạnh'], ['<1mm', 'Sát mép'], ['4cm', 'Gầm đồ']]) {
    stats.append(g1Live(label, 'dt'), g1Live(value, 'dd'));
  }
  body.append(copy, stats);
  section.append(body);
  return section;
}

function g1CmsColumns(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const pair = g1Node('div', '', 'g1-cards g1-pair');
  ['Giữ chổi luôn khô ráo', 'Bảo vệ thảm của bạn'].forEach((title, index) => {
    const card = g1Node('article', '', 'g1-card');
    card.append(g1CmsPicture((g1Media[15] || [])[index], '3.6-' + index, '420 × 298', '350 × 286'));
    card.append(g1Live(title, 'h3'));
    pair.append(card);
  });
  body.append(pair);
  section.append(body);
  return section;
}

function g1CmsAccordion(block) {
  const sets = {
    '4.3': ['Tự động giặt giẻ lau bằng nước nóng', '100 ngày đổ rác tự động', 'Tự động bổ sung dung dịch lau', 'Sấy khô giẻ lau bằng khí nóng', 'Tự động cấp nước cho bình chứa'],
    '4.5': ['Tùy chọn giặt lại giẻ lau*', 'Lau lại để đạt hiệu quả tối đa*'],
  };
  const titles = sets[block.id];
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const assets = (g1Media[block.mediaFrom] || []).slice(0, titles.length);
  body.append(g1CopyAccordion(block.id, assets, titles.map(title => ({ title, body: '' }))));
  section.append(body);
  return section;
}

function g1CmsCarousel(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('TEST'));
  body.append(g1Bi(block.knownEn, block.knownVi, 'p', 'g1-cms-warn'));
  const titles = [
    'Làm sạch điểm bẩn linh hoạt',
    'Tìm thú cưng dễ dàng',
    'Luôn quan sát thú cưng',
    'Chọn chiến lược làm sạch thân thiện với thú cưng',
    'Tăng lực hút theo từng nhu cầu làm sạch',
  ];
  const deck = g1Node('div', '', 'g1-cards g1-carousel');
  titles.forEach((title, index) => {
    const card = g1Node('article', '', 'g1-card');
    card.append(g1CmsPicture((g1Media[21] || [])[index], '5.5-' + index, '593 × 356', '227 × 198'));
    card.append(g1Live(title, 'h3'));
    deck.append(card);
  });
  body.append(g1ScrollCards(deck));
  section.append(body);
  return section;
}

function g1CmsScroll(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const titles = [
    'Né rèm cửa như chuyên gia',
    'Linh hoạt với 4 chế độ làm sạch',
    'Nói “Ok, Dreame” để bắt đầu làm sạch',
  ];
  titles.forEach((title, index) => {
    const row = g1Node('article', '', 'g1-card');
    row.append(g1CmsPicture((g1Media[22] || [])[index], '5.6-' + index, '900 × 450', '350 × 286'));
    row.append(g1Live(title, 'h3'));
    body.append(row);
  });
  section.append(body);
  return section;
}

function g1CmsCards(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Kết nối toàn diện, làm sạch thông minh'));
  const grid = g1Node('div', '', 'g1-connect');
  const titles = ['Tương thích Apple Watch', 'Làm sạch cùng trợ lý ảo', 'Truy cập một chạm với Widget'];
  titles.forEach((title, index) => {
    const card = g1Node('article');
    card.append(g1Live(title, 'h3'));
    const asset = (g1Media[23] || [])[index];
    if (asset && index !== 1) card.append(g1CmsPicture(asset, '5.8-' + index, index === 0 ? '900 × 401' : '443 × 401', '350 × 430'));
    grid.append(card);
  });
  body.append(grid);
  section.append(body);
  return section;
}

function g1CmsBox(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Trong hộp có gì'));
  const names = [
    'Robot hút bụi', 'Trạm đế', 'Chổi chính (đã lắp sẵn)', 'Nắp chắn chổi (đã lắp sẵn)',
    'Chổi cạnh (đã lắp sẵn)', 'Chất chống cặn (đã lắp sẵn)', 'Hộp chứa bụi (đã lắp sẵn)',
    'Khay giữ miếng lau', 'Miếng lau', 'Túi chứa bụi', 'Dụng cụ vệ sinh',
    'Dung dịch vệ sinh 200ml', 'Thanh nối dài dốc trạm đế', 'Hướng dẫn nhanh', 'Hướng dẫn sử dụng',
  ];
  const layout = g1Node('div', '', 'g1-pack-items g1-cms-box');
  names.forEach((name, index) => {
    const card = g1Node('figure');
    const thumbs = (g1Media[24] || []).filter(asset => asset.role === 'Grid thumbnail');
    const asset = thumbs[index] || (g1Media[24] || [])[index];
    if (asset) card.append(g1CmsPicture(asset, '6.1-' + index, '399 × 399', '350 × 350'));
    card.append(g1Live(name, 'figcaption'));
    if (index >= 4) card.classList.add('g1-pack-past-mobile');
    if (index >= 9) card.classList.add('g1-pack-past-desktop');
    layout.append(card);
  });
  body.append(layout);
  body.append(g1Bi('Desktop shows 9, mobile shows 4, then Xem thêm.', 'Desktop hiện 9 món, di động hiện 4, rồi Xem thêm.', 'p', 'g1-cms-muted'));
  section.append(body);
  return section;
}

function g1CmsSpec(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Thông số kỹ thuật'));
  body.append(g1CmsPicture(g1CmsAsset('25-0'), '6.2-0', '900 × 450', '350 × 350'));
  const groups = [
    ['Kích thước & Trọng lượng', [['Kích thước robot', '350 x 350 x 89mm (thu cảm biến VersaLift)'], ['Trọng lượng robot', '4,53kg'], ['Kích thước trạm sạc', '457 x 340 x 590mm']]],
    ['Pin & Sạc', [['Dung lượng pin', '6.400mAh']]],
    ['Hiệu năng', [['Lực hút', '20.000Pa'], ['Khả năng vượt vật cản', '60mm (bậc thềm đôi)']]],
  ];
  const wrap = g1Node('div', '', 'g1-spec-groups');
  for (const [title, rows] of groups) {
    const group = g1Node('section');
    group.append(g1Live(title, 'h3'));
    const list = g1Node('dl', '', 'g3-spec-table');
    for (const [label, value] of rows) list.append(g1Live(label, 'dt'), g1Live(value, 'dd'));
    group.append(list);
    wrap.append(group);
  }
  body.append(wrap);
  body.append(g1Bi('Three groups are visible, then the rest. This is the live X50 sheet, shortened.', 'Hiện 3 nhóm, phần còn lại nằm sau nút. Đây là bảng X50, rút gọn.', 'p', 'g1-cms-muted'));
  section.append(body);
  return section;
}

function g1CmsModels(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Tìm robot phù hợp với bạn'));
  const table = g1Node('table', '', 'g1-compare-table');
  const head = table.createTHead().insertRow();
  ['', 'X50 Ultra', 'X40 Ultra'].forEach(name => {
    const cell = g1Node('th', name);
    head.append(cell);
  });
  const rows = [
    ['Khả năng vượt vật cản', '60mm (bậc thềm đôi)', '22mm'],
    ['Điều hướng', 'VersaLift DToF', 'LDS'],
    ['Lực hút tối đa', '20.000Pa', '12.000Pa'],
    ['Nâng chổi chính', '✓', '✓'],
  ];
  const tbody = table.createTBody();
  for (const row of rows) {
    const line = tbody.insertRow();
    for (const cell of row) line.insertCell().append(g1Live(cell));
  }
  body.append(table);
  body.append(g1Bi('First column stays highlighted. Later rows exist on X50 and follow the same label rule.', 'Cột đầu được tô. X50 còn các dòng sau, cùng quy tắc nhãn.', 'p', 'g1-cms-muted'));
  section.append(body);
  return section;
}

function g1CmsRemarks(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner g1-remarks');
  body.append(g1CmsHeading('Ghi chú'));
  const lines = [
    '*Như chưa từng có: so sánh với sản phẩm thế hệ trước, số liệu tính đến ngày ra mắt.',
    '*6cm: khoảng cách giữa các bậc phải lớn hơn 4cm. Vật cản đơn tối đa 4,2cm trong phòng thí nghiệm.',
    '*89mm: khi bật VersaLift, robot có thể làm sạch dưới đồ nội thất gần bằng chiều cao thân máy.',
    '*Lên đến 20.000Pa: đo trong phòng thí nghiệm.',
  ];
  lines.forEach((line, index) => body.append(g1Live((index + 1) + '. ' + line, 'p')));
  body.append(g1Bi('X50 has more lines in custom.remarks. Each line is one note.', 'X50 còn nhiều dòng trong custom.remarks. Mỗi dòng là một ghi chú.', 'p', 'g1-cms-muted'));
  section.append(body);
  return section;
}

function g1CmsFaq(block) {
  const section = g1CmsBlock(block);
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Câu hỏi thường gặp'));
  const faq = g1Node('div', '', 'g3-faq');
  const items = [
    ['X50 Ultra có những nâng cấp chính nào so với X40 Ultra?', 'Lực hút, loại chổi chính, khả năng nâng cảm biến và chiều cao vượt chướng ngại vật.'],
    ['Bộ phụ kiện bao gồm những gì?', 'Chổi đôi chống rối, chổi cạnh, bộ lọc, túi bụi, miếng lau và nước lau sàn.'],
    ['X50 Ultra hỗ trợ những chế độ làm sạch nào?', 'Chỉ hút, chỉ lau, hút và lau, hút trước – lau sau.'],
    ['Miếng lau có bị ẩm mốc sau khi lau vết bẩn dạng lỏng không?', 'Không. Có sấy khí nóng 45°C.'],
    ['Có chỉnh được nhiệt độ nước tự làm sạch không?', 'Có. 80°C, 60°C, 45°C và nhiệt độ phòng, trong Dreamehome.'],
  ];
  for (const [question, answer] of items) {
    const details = g1Node('details');
    details.append(g1Live(question, 'summary'), g1Live(answer, 'p'));
    faq.append(details);
  }
  body.append(faq);
  section.append(body);
  return section;
}

function g1CmsFallback(block) {
  const section = g1CmsBlock(block);
  section.classList.add('g3-light-panel');
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1Live('Mô tả (khi chưa có nội dung flagship)', 'h2', 'g3-group-heading'));
  body.append(g1Bi(block.entryEn, block.entryVi, 'p'));
  body.append(g1Bi(
    'Do not enter Flagship content here.',
    'Không nhập nội dung Flagship ở section này.',
    'p',
    'g1-cms-warn',
  ));
  section.append(body);
  return section;
}

function g1MetaRow(label, control) {
  const row = g1Node('div', '', 'g1-meta-row');
  const name = g1Live(label, 'div', 'g1-meta-label');
  name.title = label;
  row.append(name, control);
  return row;
}

function g1AddPill() {
  return g1Live('+ Add', 'span', 'g1-meta-add');
}

function g1APill(text) {
  const pill = g1Node('span', '', 'g1-a-pill');
  pill.append(g1Live('A', 'span', 'g1-a-icon'), g1Live(text, 'span', 'g1-a-text'));
  return pill;
}

function g1PlusButton() {
  return g1Live('+', 'span', 'g1-meta-plus');
}

function g1ProductThumb(url) {
  const img = document.createElement('img');
  img.className = 'g1-meta-thumb g1-meta-thumb--photo';
  img.src = url;
  img.alt = '';
  img.width = 20;
  img.height = 20;
  return img;
}

function g1EntryCluster(name, more, withPlus = true) {
  const cluster = g1Node('div', '', 'g1-meta-cluster');
  const chip = g1Node('span', '', 'g1-meta-product');
  chip.title = name;
  chip.append(g1Node('span', '', 'g1-meta-thumb g1-meta-thumb--entry'), g1Live(name, 'span', 'is-cut'));
  cluster.append(chip);
  if (more > 0) {
    const button = g1Node('button', 'Show ' + more + ' more', 'g1-meta-more');
    button.type = 'button';
    button.translate = false;
    cluster.append(button);
  }
  if (withPlus) cluster.append(g1PlusButton());
  return cluster;
}

function g1CmsMetafieldsView() {
  const section = g1Node('section', '', 'g3 g3-section g3-light-panel g1-block');
  section.id = 'g1-meta';
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  const card = g1Node('div', '', 'g1-meta-card');
  const head = g1Node('div', '', 'g1-meta-card__head');
  head.append(g1Live('Product metafields', 'h2'));
  const actions = g1Node('div', '', 'g1-meta-card__actions');
  const viewAll = g1Node('a', 'View all', 'g1-meta-view');
  viewAll.href = '#g1-meta';
  viewAll.translate = false;
  const addDef = g1Node('span', 'Add definition', 'g1-meta-define');
  addDef.translate = false;
  actions.append(viewAll, addDef);
  head.append(actions);
  card.append(head);

  card.append(g1MetaRow('Disclosures', g1AddPill()));
  card.append(g1MetaRow('[Thẻ SP] Tên ngắn', g1APill('X50 Ultra')));
  card.append(g1MetaRow('[Thẻ SP] Phụ đề mega menu', g1APill('Vượt gờ 6cm | AI tránh vật cản')));
  const lines = g1Node('div', '', 'g1-meta-multiline');
  for (const line of ['Vượt thềm đến 6cm', 'Công nghệ AI tránh vật cản', 'Giặt giẻ lau nước nóng 80℃']) {
    lines.append(g1Live(line, 'div'));
  }
  card.append(g1MetaRow('[Thẻ SP] Mô tả ngắn', lines));
  card.append(g1MetaRow('[PDP] Lưu ý', g1AddPill()));

  const specs = g1Node('div', '', 'g1-meta-cluster');
  specs.append(g1APill('Dung lượng pin|6400'));
  const moreSpecs = g1Node('button', 'Show 31 more', 'g1-meta-more');
  moreSpecs.type = 'button';
  moreSpecs.translate = false;
  const specRest = g1Node('div', '', 'g1-meta-more-list');
  specRest.hidden = true;
  for (const line of [
    'Hệ thống điều hướng|Retractable Lidar', 'Công nghệ tránh vật cản|Double Camera AI + LED', 'Camera AI|double',
    'Cảm biến Laser 3D mặt trước|Có', 'Nhận diện thú cưng|Có', 'Lực hút|20000', 'Loại chổi chính|HyperStream DuoBrush',
    'Chổi chính có khả năng nâng hạ|Có', 'Chổi cạnh có khả năng nâng hạ|Có', 'Chổi cạnh mở rộng|Có', 'Chổi cạnh chống rối|Có',
    'Dung tích hộp bụi trong máy|395 ml', 'Phương thức lau|Mop pads 180 RPM 10N', 'Nâng giẻ khi gặp thảm|10,5 mm',
    'Xòe giẻ lau sát cạnh|Có', 'Dung tích bình nước trong máy|80 ml', 'Giặt giẻ bằng nước nóng|80°C', 'Sấy khô giẻ lau|45°C',
    'Tính năng tự động để lại giẻ tại trạm sạc|Có', 'Tự làm sạch trạm sạc|AceClean™', 'Ngăn đựng nước lau sàn chuyên dụng tại trạm|√',
    'Dung tích túi rác tại trạm sạc|3,2 L', 'Dung tích bình nước sạch tại trạm|4,5 L/4 L', 'Truy cập camera từ xa (đàm thoại/quan sát)|√',
    'Khả năng vượt vật cản (leo gờ)|42-60 mm extra wheels 2.0', 'Phân khúc|Flagship', 'Giá Online: 24,890,000 | 21,490,000',
    'Tự làm sạch trạm sạc|√3° generation', 'Giá Online|24490000', 'Giá Offline|22490000', 'Bnundle Gift|Floor cleaner 1L',
  ]) specRest.append(g1APill(line));
  moreSpecs.addEventListener('click', () => { specRest.hidden = !specRest.hidden; });
  specs.append(moreSpecs, g1PlusButton(), specRest);
  const clearSpecs = g1Node('button', '×', 'g1-meta-clear');
  clearSpecs.type = 'button';
  clearSpecs.translate = false;
  clearSpecs.setAttribute('aria-label', 'Clear');
  const specsRow = g1MetaRow('[PDP] Thông số kỹ thuật', specs);
  specsRow.classList.add('g1-meta-row--clear');
  specsRow.append(clearSpecs);
  card.append(specsRow);

  const boxUrl = 'https://cdn.shopify.com/s/files/1/0738/3678/9830/files/X50_Ultra_Co8_41e75201-6d15-45a1-a5df-91a46e8a24e3.jpg?v=1788769535';
  const file = g1Node('span', '', 'g1-meta-file');
  file.title = boxUrl;
  const fileIcon = g1Node('span', '', 'g1-meta-file-icon');
  fileIcon.innerHTML = '<svg viewBox="0 0 20 20" width="16" height="16"><path fill="currentColor" fill-rule="evenodd" d="M12.207 3.793a4 4 0 0 1 0 5.657l-1.414 1.414a1 1 0 0 1-1.414-1.414l1.414-1.414a2 2 0 0 0-2.828-2.828L5.843 7.33a2 2 0 0 0 0 2.829 1 1 0 0 1-1.414 1.414 4 4 0 0 1 0-5.657l2.121-2.122a4 4 0 0 1 5.657 0Zm-4.414 12.414a4 4 0 0 1 0-5.657l1.414-1.414a1 1 0 0 1 1.414 1.414l-1.414 1.414a2 2 0 1 0 2.828 2.828l2.122-2.121a2 2 0 0 0 0-2.829 1 1 0 1 1 1.414-1.414 4 4 0 0 1 0 5.657l-2.121 2.122a4 4 0 0 1-5.657 0Z"/></svg>';
  file.append(fileIcon, g1Live(boxUrl, 'span', 'g1-url'));
  card.append(g1MetaRow('[PDP] Trọn bộ sản phẩm (lin…', file));

  const guideField = g1Node('div', '', 'g1-meta-link-field');
  const guide = g1Node('a', 'Xem hướng dẫn lắp đặt', 'g1-meta-link');
  guide.href = 'https://youtu.be/Q2gTf6D--YQ?si=B2sNs3Hh-7osHwgp';
  guide.target = '_blank';
  guide.rel = 'noopener';
  guide.translate = false;
  guideField.append(guide);
  card.append(g1MetaRow('[PDP] Hướng dẫn lắp đặt', guideField));

  const related = g1Node('div', '', 'g1-meta-cluster');
  const relatedMain = g1Node('span', '', 'g1-meta-product is-related');
  relatedMain.append(
    g1ProductThumb('https://cdn.shopify.com/s/files/1/0738/3678/9830/files/Thumbnail_Dreame_web_T11_BFriday_Vacuum_X50_Pro_Ultra.jpg?v=1795168665'),
    g1Live('Robot hút bụi lau sàn chuyên dụng thông minh Dreame X50 Pro Ultra', 'span', 'is-cut'),
  );
  const relatedMore = g1Node('button', 'Show 1 more', 'g1-meta-more');
  relatedMore.type = 'button';
  relatedMore.translate = false;
  const relatedRest = g1Node('span', '', 'g1-meta-product');
  relatedRest.hidden = true;
  relatedRest.append(
    g1ProductThumb('https://cdn.shopify.com/s/files/1/0738/3678/9830/files/Thumbnail_Dreame_web_T11_BFriday_Vacuum_X60_Ultra.jpg?v=1795168626'),
    g1Live('Robot hút bụi lau sàn chuyên dụng thông minh Dreame X60 Ultra', 'span'),
  );
  relatedMore.addEventListener('click', () => { relatedRest.hidden = !relatedRest.hidden; });
  related.append(relatedMain, relatedMore, g1PlusButton(), relatedRest);
  card.append(g1MetaRow('Related products', related));

  const comp = g1Node('div', '', 'g1-meta-cluster');
  const compMain = g1Node('span', '', 'g1-meta-product is-full');
  compMain.append(
    g1ProductThumb('https://cdn.shopify.com/s/files/1/0738/3678/9830/files/mova_nuoc_lau_san-recovered_2f4fb5cbd9bb41eda52bfe0f5d45733a.jpg?v=1784286073'),
    g1Live('Nước lau sàn chuyên dụng Dreame', 'span'),
  );
  comp.append(compMain, g1PlusButton());
  card.append(g1MetaRow('Complementary products', comp));

  const series = g1Node('span', '', 'g1-meta-select');
  series.append(g1Live('X Series', 'span'), g1Live('⌄', 'span', 'g1-meta-caret'));
  card.append(g1MetaRow('[Filter] Series', series));

  const dock = g1APill('Tự động giặt sấy…');
  dock.title = 'Tự động giặt sấy giẻ, Giặt giẻ nước nóng, Sấy khí nóng, Tự thêm nước lau sàn';
  card.append(g1MetaRow('[Filter] Trạm sạc', dock));
  card.append(g1MetaRow('[Filter] Chổi chính', g1APill('Chổi đôi chống rối')));

  const mop = g1APill('Giẻ lau xoay');
  mop.title = 'Giẻ lau xoay, Xoè giẻ';
  card.append(g1MetaRow('[Filter] Giẻ lau', mop));
  card.append(g1MetaRow('[Filter] Lực hút', g1APill('≥ 20.000Pa')));
  card.append(g1MetaRow('[Filter] Xoè chổi cạnh', g1APill('Có')));
  card.append(g1MetaRow('[Filter] Lau sàn nước nóng', g1APill('Không')));
  const floor = g1APill('Sàn gỗ');
  floor.title = 'Sàn gỗ, Sàn gạch, Sàn có thảm';
  card.append(g1MetaRow('[Filter] Loại sàn phù hợp', floor));
  for (const label of ['[Filter] Chế độ lau sàn', '[Filter] Cuộn lăn tràn viền', '[Filter] Ngã phẳng 180 độ', '[Filter] Chống rối, cắt tóc', '[Filter] Diện tích', '[Filter] Bộ lọc']) {
    card.append(g1MetaRow(label, g1AddPill()));
  }
  const flagship = [
    ['[Flagship] 1.1 Banner đầu trang', '[X60 Ultra, X50 Ultra] Khối media + chữ · Dreame X50 Ultra', 19],
    ['[Flagship] 1.2 Lưới tính năng nổi bật', '[X60 Ultra, X50 Ultra] Lưới tính năng nổi bật · HyperStream™ DuoBrush chống rối tóc', 8],
    ['[Flagship] 1.3 Chuyên gia nói gì', '[X60 Ultra, X50 Ultra, TP10] Chuyên gia nói gì · Max Tech', 2],
    ['[Flagship] 1.4 Truyền thông nói gì', '[X60 Ultra, X50 Ultra] Truyền thông nói gì · featured-item-npspf0pt', 5],
    ['[Flagship] 2.1 · 3.1 · 4.1 · 5.1 Video cuộn hiện chữ', '[X50 Ultra] Video cuộn hiện chữ · Công nghệ vượt chướng ngại vật đầu tiên – cho hiệu quả làm sạch tối ưu.', 3],
    ['[Flagship] 2.2 Tab ghim cuộn 1', '[X60 Ultra, X50 Ultra] Tab ghim cuộn 1 · Vượt chướng ngại vật cao tới 6cm', 1],
    ['[Flagship] 2.3 So sánh 2 media', '[X60 Ultra, X50 Ultra] So sánh 2 media · featured-item-hg436tyy', 1],
    ['[Flagship] 2.4 · 2.6 · 2.7 · 3.2 · 3.3 · 4.2 · 4.4 · 5.2 · 5.4 · 5.7 · 5.9 Khối media + chữ', '[X60 Ultra, X50 Ultra] Khối media + chữ · Dreame X50 Ultra', 11],
    ['[Flagship] 2.5 Tab ghim cuộn 2', '[X60 Ultra, X50 Ultra] Tab ghim cuộn 2 · Quét 360°', 1],
    ['[Flagship] 3.4 Media dạng tab 1', '[X60 Ultra, X50 Ultra] Media dạng tab 1 · Chổi cao su có lông', 1],
    ['[Flagship] 3.5 Ảnh trượt khi cuộn', '[X50 Ultra] Ảnh trượt khi cuộn · Vươn xa hơn với SideReach™', 0],
    ['[Flagship] 3.6 Ảnh + chữ 2 cột', '[X60 Ultra, X50 Ultra] Ảnh + chữ 2 cột · Giữ chổi luôn khô ráo', 1],
    ['[Flagship] 4.3 Accordion media 1', '[X60 Ultra, X50 Ultra] Accordion media 1 · Tự động giặt giẻ lau bằng nước nóng', 4],
    ['[Flagship] 4.5 Accordion media 2', '[X60 Ultra, X50 Ultra] Accordion media 2 · Tùy chọn giặt lại giẻ lau*', 1],
    ['[Flagship] 5.3 Media dạng tab 2', '[X60 Ultra, X50 Ultra] Media dạng tab 2 · Nâng miếng lau', 3],
    ['[Flagship] 5.5 Carousel thẻ ảnh', '[X60 Ultra, X50 Ultra] Carousel thẻ ảnh · Làm sạch điểm bẩn linh hoạt', 4],
    ['[Flagship] Carousel thẻ ảnh 2', '', -1],
    ['[Flagship] 5.6 Media cuộn', '[X60 Ultra, X50 Ultra] Media cuộn · Né rèm cửa như chuyên gia', 2],
    ['[Flagship] 5.8 Lưới thẻ ảnh', '[X50 Ultra] Lưới thẻ ảnh · Tương thích Apple Watch', 2],
    ['[Flagship] 6.1 Trong hộp – Danh sách', '[X60 Ultra, X50 Ultra] Trong hộp · Robot hút bụi', 14],
  ];
  for (const [label, name, more] of flagship) {
    card.append(g1MetaRow(label, more < 0 ? g1AddPill() : g1EntryCluster(name, more)));
  }
  const fileName = g1Node('span', '', 'g1-meta-file');
  fileName.title = 'https://cdn.shopify.com/s/files/1/0738/3678/9830/files/x50-ultra-box-robot-base-station.png?v=1791544550';
  fileName.append(g1Live('🖼', 'span'), g1Live('x50-ultra-box-robot-base-station.png', 'span'));
  card.append(g1MetaRow('[Flagship] 6.1 Trong hộp – Ảnh tổng', fileName));
  card.append(g1MetaRow('[Flagship] 6.1 Trong hộp – Tên ảnh tổng', g1APill('X50 Ultra')));
  card.append(g1MetaRow('[Flagship] 6.2 Bảng thông số', g1EntryCluster('[X50 Ultra] Bảng thông số · X50 Ultra', 0, false)));
  card.append(g1MetaRow('[Flagship] 6.3 So sánh model', g1EntryCluster('[X50 Ultra] So sánh model · X50 Ultra', 1)));
  const remarks = g1Node('div', '', 'g1-meta-multiline');
  remarks.append(g1Live('*Như chưa từng có: Trừ khi có ghi chú khác, các so sánh được thực hiện với sản phẩm thế hệ trước của chúng tôi, số liệu tính đến ngày ra mắt.', 'div'));
  card.append(g1MetaRow('[Flagship] 6.4 Ghi chú', remarks));
  card.append(g1MetaRow('[Flagship] 6.5 Câu hỏi thường gặp', g1EntryCluster('[X60 Ultra, X50 Ultra] Câu hỏi thường gặp · X50 Ultra có những nâng cấp chính nào so với X40 Ultra?', 4)));

  body.append(card);
  section.append(body);
  return section;
}

function g1CmsReviews(block) {
  const section = g1CmsBlock(block);
  section.classList.add('g3-light-panel');
  const body = g1Node('div', '', 'g3-wrap g1-block__inner');
  body.append(g1CmsHeading('Đánh giá của khách hàng'));
  body.append(g1Bi(
    'Judge.me widget. There is no product metafield to fill. Stars and text come from the app.',
    'Widget Judge.me. Không có metafield sản phẩm để điền. Sao và chữ lấy từ app.',
    'p',
  ));
  body.append(g1Live('Đánh giá', 'p', 'g1-cms-review-tab'));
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
  fallback: g1CmsFallback,
  metafields: g1CmsMetafieldsView,
};

function g1CmsGroup(stage, block, seen) {
  if (seen.has(block.group) || !/^[1-6]$/.test(block.group)) return;
  seen.add(block.group);
  const band = g1Node('div', '', 'g1-cms-tab');
  band.id = 'g1-tab-' + block.group;
  band.append(g1Live(g1EditorSections[block.group], 'h2'));
  stage.append(band);
}

function g1CmsPair(value) {
  const match = String(value || '').match(/(\d+)\s*×\s*(\d+)/);
  return match ? match[1] + ' × ' + match[2] : '';
}

function g1CmsSpecs(block) {
  return block.sizes.map((size, index) => {
    let sel = '[data-g1-media="' + block.id + '-' + index + '"]';
    if (block.id === 'Buy') sel = index === 0 ? '[data-g1-media="buy-0"]' : '[data-g1-media="buy-swatch-0"]';
    return {
      sel,
      slot: block.en + ' · ' + size.name,
      pc: g1CmsPair(size.sopD),
      mb: g1CmsPair(size.sopM),
      pcRatio: '',
      mbRatio: '',
      fmt: 'SOP',
      sm: /logo|thumb|Column image/i.test(size.name),
      sourceLabel: 'SOP upload',
      copyTitle: 'Click to copy the SOP upload size',
    };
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

function g1CmsAnswer(block) {
  if (block.id === 'Buy') {
    return {
      en: 'Add this in Theme Editor section Thông tin sản phẩm Dreame (main-product-dreame). Product title, gallery (product media, 1:1, SOP ≥1600×1600, frame 590×590 / 366×366, thumbnail crop 216×216), price and compare-at (VND, badge Giảm), option Màu with a variant image on each swatch, the Judge.me rating line, DealEasy blocks whose types are gift-with-product and bogo-banner (no Theme Editor display name was captured), [PDP] Lưu ý (custom.pdp_notice, optional, empty on X50), and Thường được mua cùng = Shopify Search & Discovery complementary products, max 4, not custom.pdp_accessories. Buttons are Thêm vào giỏ / Mua ngay. Fixed by the theme, not per product: 4 service tiles, the share row, the breadcrumb, and the sticky buy bar. Mô tả sản phẩm is disabled on this template.',
      vi: 'Thêm trong section Theme Editor Thông tin sản phẩm Dreame (main-product-dreame). Tên sản phẩm, gallery (Media của sản phẩm, 1:1, SOP ≥1600×1600, khung 590×590 / 366×366, thumbnail cắt 216×216), giá và giá gốc (VND, nhãn Giảm), tùy chọn Màu với ảnh biến thể, dòng sao Judge.me, khối DealEasy loại gift-with-product và bogo-banner (không bịa tên hiển thị trong Theme Editor), [PDP] Lưu ý (custom.pdp_notice, không bắt buộc, X50 đang trống), Thường được mua cùng = sản phẩm bổ trợ Shopify Search & Discovery, tối đa 4, không phải custom.pdp_accessories. Nút Thêm vào giỏ / Mua ngay. Theme gắn sẵn, không nhập theo sản phẩm: 4 ô chính sách, hàng chia sẻ, breadcrumb, thanh mua dính. Mô tả sản phẩm đang tắt trên template này.',
    };
  }
  if (block.id === 'Menu') {
    return {
      en: 'Section Menu sản phẩm (mc-product-tabbar). Do not type the menu items here. The left label is [Thẻ SP] Tên ngắn (custom.card_title), or the product title if that is empty. Each mc-product-content section’s Menu label becomes an item, in page order. A section whose blocks all render nothing is dropped. Live X50: Tổng quan · Vượt chướng ngại vật · Làm sạch mạnh mẽ · Trạm sạc đa năng · Thông minh · Phụ kiện & Thông số · Đánh giá.',
      vi: 'Section Menu sản phẩm (mc-product-tabbar). Không gõ từng mục menu ở đây. Nhãn trái là [Thẻ SP] Tên ngắn (custom.card_title), trống thì dùng tên sản phẩm. Nhãn Menu của mỗi section mc-product-content thành một mục, theo thứ tự trang. Section mà mọi khối không ra gì thì bị bỏ. X50 đang là: Tổng quan · Vượt chướng ngại vật · Làm sạch mạnh mẽ · Trạm sạc đa năng · Thông minh · Phụ kiện & Thông số · Đánh giá.',
    };
  }
  if (block.id === 'Reviews') {
    return {
      en: 'Section Đánh giá khách hàng (mc-product-reviews), Judge.me, heading “Đánh giá của khách hàng”, menu label “Đánh giá”. Content does not enter a product metafield here.',
      vi: 'Section Đánh giá khách hàng (mc-product-reviews), Judge.me, tiêu đề “Đánh giá của khách hàng”, menu “Đánh giá”. Không nhập metafield sản phẩm ở đây.',
    };
  }
  const shown = (block.fields || []).filter(field => field.code !== 'admin_title');
  const fieldsEn = shown.map(field => field.code + (field.req ? ' (required)' : '')).join(', ');
  const fieldsVi = shown.map(field => field.code + (field.req ? ' (bắt buộc)' : '')).join(', ');
  const sizesEn = (block.sizes || []).map(size => size.name + ': SOP ' + size.sopD + ' / ' + size.sopM + '. X50 ' + size.x50D + ' / ' + size.x50M + '. Frame ' + size.frameD + ' / ' + size.frameM).join(' ');
  const sizesVi = (block.sizes || []).map(size => {
    const shifted = /known shift/i.test(size.x50D);
    const x50 = shifted ? 'đang lệch, đừng lấy file đang hiện làm đúng mục' : (size.x50D + ' / ' + size.x50M);
    const sopM = /portrait/i.test(size.sopM) ? 'dọc, thường 780 × 1440–1688' : size.sopM;
    return size.name + ': SOP ' + size.sopD + ' / ' + sopM + '. X50 ' + x50 + '. Khung ' + size.frameD + ' / ' + size.frameM;
  }).join(' ');
  const sharedEn = block.mo && block.mo !== '—' ? ' If this entry is also used by another product, choose Add entry. Do not edit the shared entry.' : '';
  const sharedVi = block.mo && block.mo !== '—' ? ' Nếu mục này đang được sản phẩm khác dùng, chọn Add entry, đừng sửa mục chung.' : '';
  const bugEn = block.knownEn ? ' ' + block.knownEn : '';
  const bugVi = block.knownVi ? ' ' + block.knownVi : '';
  return {
    en: 'Theme Editor tab: ' + block.themeEn + '. Block: ' + block.block + '. Add it at Product → Metafields → ' + block.metaLabel + ', code ' + block.meta + '. ' + block.entryEn + ' Fields: ' + (fieldsEn || 'none') + '. If it is empty, the block hides and the tab can disappear from the menu. ' + sizesEn + sharedEn + (block.id === '6.1' ? ' This is not [PDP] Trọn bộ sản phẩm. The overview file is [Flagship] 6.1 Trong hộp – Ảnh tổng (custom.box_overview) and its name is [Flagship] 6.1 Trong hộp – Tên ảnh tổng (custom.box_overview_title).' : '') + (block.id === '6.2' ? ' One custom.flagship_spec_sheet, not the [PDP] Thông số kỹ thuật list (custom.specifications).' : '') + bugEn,
    vi: 'Tab Theme Editor: ' + block.themeVi + '. Khối: ' + block.block + '. Thêm ở Sản phẩm → Metafields → ' + block.metaLabel + ', mã ' + block.meta + '. ' + block.entryVi + ' Ô: ' + (fieldsVi || 'không có') + '. Trống thì khối ẩn, tab có thể mất khỏi menu. ' + sizesVi + sharedVi + (block.id === '6.1' ? ' Không phải [PDP] Trọn bộ sản phẩm. Ảnh tổng là [Flagship] 6.1 Trong hộp – Ảnh tổng (custom.box_overview), tên ảnh là [Flagship] 6.1 Trong hộp – Tên ảnh tổng (custom.box_overview_title).' : '') + (block.id === '6.2' ? ' Một mục custom.flagship_spec_sheet, không phải danh sách [PDP] Thông số kỹ thuật (custom.specifications).' : '') + bugVi,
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

function g1CmsFacts(rows) {
  const list = g1Node('dl', '', 'g1-facts');
  for (const [en, vi, value] of rows) {
    const line = g1Node('div');
    line.append(g1Bi(en, vi, 'dt'), value instanceof Node ? value : g1Live(String(value), 'dd'));
    list.append(line);
  }
  return list;
}

function g1CmsCode(text) {
  const code = g1Node('code', text);
  code.translate = false;
  return code;
}

function g1CmsDetails(block, panel) {
  panel.replaceChildren();
  const lang = g1CmsLang();
  const teams = g1Node('div', '', 'g3-fields__teams');
  teams.setAttribute('role', 'group');
  const content = g1Node('div', '', 'g3-fields__content g3-section-fields__content');
  const design = g1Node('div');
  const text = g1Node('div');
  const identity = [
    ['Theme Editor section', 'Section trong Theme Editor', g1CmsPick(block, 'theme')],
    ['Block name', 'Tên khối', block.block],
    ['Block file', 'File khối', block.liquid],
    ['Metafield', 'Metafield', block.metaLabel],
    ['Metafield code', 'Mã metafield', block.meta],
    ['Metaobject', 'Metaobject', block.moLabel + (block.mo !== '—' ? ' · ' + block.mo : '')],
    ['How many', 'Số mục', g1CmsPick(block, 'count')],
    ['Entry rule', 'Quy tắc đánh số', g1CmsPick(block, 'entry')],
    ['Legacy handbook id', 'Mã handbook cũ', block.legacy || '—'],
  ];
  const answer = g1CmsAnswer(block);
  const lead = g1Bi(answer.en, answer.vi, 'p', 'g1-cms-answer');
  design.append(lead.cloneNode(true));
  text.append(lead);
  const factNodes = g1Node('div', '', 'g1-cms-identity');
  for (const [en, vi, value] of identity) {
    const row = g1Node('p');
    row.append(g1Bi(en, vi, 'strong'), g1Live(' ' + value));
    factNodes.append(row);
  }
  design.append(factNodes.cloneNode(true));
  text.append(factNodes);
  design.append(g1Bi(g1CmsHow.crop.en, g1CmsHow.crop.vi, 'p', 'g1-order-note'));
  if (block.knownEn) design.append(g1Bi(block.knownEn, block.knownVi, 'p', 'g1-cms-warn'));
  if (block.sizes.length) {
    const table = g1Node('table');
    const head = table.createTHead().insertRow();
    for (const [en, vi] of [
      ['Slot', 'Ô'],
      ['SOP desktop', 'SOP desktop'],
      ['SOP mobile', 'SOP di động'],
      ['On X50, desktop', 'Đang dùng trên X50, desktop'],
      ['On X50, mobile', 'Đang dùng trên X50, di động'],
      ['Frame desktop', 'Khung desktop'],
      ['Frame mobile', 'Khung di động'],
    ]) head.append(g1Bi(en, vi, 'th'));
    const body = table.createTBody();
    for (const size of block.sizes) {
      const row = body.insertRow();
      for (const value of [size.name, size.sopD, size.sopM, size.x50D, size.x50M, size.frameD, size.frameM]) {
        row.insertCell().append(g1Live(value || '—'));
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
      row.insertCell().append(g1Live(field.label));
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
  open.addEventListener('click', () => g1FieldBrowser.open(block.id.toLowerCase()));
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
  for (const label of ['ID', 'Block', 'Slot', 'SOP desktop', 'SOP mobile', 'X50 desktop', 'X50 mobile', 'Frame desktop', 'Frame mobile']) {
    head.append(g1Node('th', label));
  }
  const body = table.createTBody();
  for (const block of g1CmsJumpBlocks()) {
    for (const size of block.sizes) {
      const row = body.insertRow();
      row.insertCell().textContent = block.id;
      row.insertCell().textContent = block.vi;
      row.insertCell().textContent = size.name;
      for (const value of [size.sopD, size.sopM, size.x50D, size.x50M, size.frameD, size.frameM]) {
        row.insertCell().textContent = value || '—';
      }
    }
  }
}

function g1RegisterCmsLanguage() {
  for (const block of g1CmsBlocks) {
    handbookVietnamese[block.en] = block.vi;
    handbookVietnamese[block.id + ' · ' + block.en] = block.id + ' · ' + block.vi;
  }
  Object.assign(handbookVietnamese, {
    'In template': 'Trong template',
    'Tab 1': 'Tab 1',
    'Tab 2': 'Tab 2',
    'Tab 3': 'Tab 3',
    'Tab 4': 'Tab 4',
    'Tab 5': 'Tab 5',
    'Tab 6': 'Tab 6',
    'SOP upload': 'Cỡ SOP',
    'Click to copy the SOP upload size': 'Bấm để chép cỡ SOP',
    'Flagship reference sizes': 'Cỡ ảnh Flagship',
    'SOP size is the upload target. X50 is the file on the live product. Frame is the measured render. The theme crops to the frame.': 'SOP là cỡ nên tải lên. X50 là file đang dùng. Khung là kích thước đã đo lúc render. Theme cắt theo khung.',
    'Checked against the live Flagship template on': 'Đối chiếu template Flagship ngày',
    'Legacy US order': 'Thứ tự US cũ',
  });
  for (const block of g1CmsBlocks) {
    for (const size of block.sizes) {
      handbookVietnamese[block.en + ' · ' + size.name] = block.vi + ' · ' + size.name;
    }
  }
}

function g1TagId(block) {
  return 'sec-' + String(block.id).toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function g1RebuildJump() {
  const select = document.getElementById('hb-jump');
  if (!select) return;
  select.querySelectorAll('optgroup').forEach(node => node.remove());
  [...select.options].forEach(opt => {
    if (opt.value && !opt.hasAttribute('data-hb-extra')) opt.remove();
  });
  const extra = select.querySelector('[data-hb-extra]');
  for (const row of g1Sections) {
    const opt = document.createElement('option');
    opt.value = 'sec-' + row.tagId.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    opt.textContent = row.jump;
    opt.translate = false;
    select.insertBefore(opt, extra);
  }
}

function g1PolishEditorLabels() {
  g1RebuildJump();
}

function g1EditorIcon(kind) {
  const icon = g1Node('span', '', 'g1-editor-ico g1-editor-ico--' + kind);
  icon.setAttribute('aria-hidden', 'true');
  const svg = {
    section: '<svg viewBox="0 0 20 20" width="16" height="16"><path fill="currentColor" d="M3.5 6.25c0-1.519 1.231-2.75 2.75-2.75.414 0 .75.336.75.75s-.336.75-.75.75c-.69 0-1.25.56-1.25 1.25 0 .414-.336.75-.75.75s-.75-.336-.75-.75Z"/><path fill="currentColor" fill-rule="evenodd" d="M3.5 9.25c0-.966.784-1.75 1.75-1.75h9.5c.966 0 1.75.784 1.75 1.75v1.5c0 .966-.784 1.75-1.75 1.75h-9.5c-.966 0-1.75-.784-1.75-1.75v-1.5Zm1.75-.25c-.138 0-.25.112-.25.25v1.5c0 .138.112.25.25.25h9.5c.138 0 .25-.112.25-.25v-1.5c0-.138-.112-.25-.25-.25h-9.5Z"/><path fill="currentColor" d="M3.5 13.75c0 1.519 1.231 2.75 2.75 2.75.414 0 .75-.336.75-.75s-.336-.75-.75-.75c-.69 0-1.25-.56-1.25-1.25 0-.414-.336-.75-.75-.75s-.75.336-.75.75Z"/><path fill="currentColor" d="M13.75 3.5c1.519 0 2.75 1.231 2.75 2.75 0 .414-.336.75-.75.75s-.75-.336-.75-.75c0-.69-.56-1.25-1.25-1.25-.414 0-.75-.336-.75-.75s.336-.75.75-.75Z"/><path fill="currentColor" d="M13.75 16.5c1.519 0 2.75-1.231 2.75-2.75 0-.414-.336-.75-.75-.75s-.75.336-.75.75c0 .69-.56 1.25-1.25 1.25-.414 0-.75.336-.75.75s.336.75.75.75Z"/><path fill="currentColor" d="M11.75 4.25c0 .414-.336.75-.75.75h-2c-.414 0-.75-.336-.75-.75s.336-.75.75-.75h2c.414 0 .75.336.75.75Z"/><path fill="currentColor" d="M11 16.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75h-2c-.414 0-.75.336-.75.75s.336.75.75.75h2Z"/></svg>',
    content: '<svg viewBox="0 0 16 16" width="16" height="16"><rect x="1.4" y="1.4" width="13.2" height="13.2" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="3.5" y="4.1" width="9" height="1.6" rx="0.4" fill="currentColor"/><rect x="3.5" y="7.2" width="9" height="1.6" rx="0.4" fill="currentColor"/><rect x="3.5" y="10.3" width="5.6" height="1.6" rx="0.4" fill="currentColor"/></svg>',
    link: '<svg viewBox="0 0 20 20" width="16" height="16"><path fill="currentColor" fill-rule="evenodd" d="M15.842 4.175a3.746 3.746 0 0 0-5.298 0l-2.116 2.117a3.75 3.75 0 0 0 .01 5.313l.338.336a.75.75 0 1 0 1.057-1.064l-.339-.337a2.25 2.25 0 0 1-.005-3.187l2.116-2.117a2.246 2.246 0 1 1 3.173 3.18l-1.052 1.047a.75.75 0 0 0 1.058 1.064l1.052-1.047a3.746 3.746 0 0 0 .006-5.305Zm-11.664 11.67a3.75 3.75 0 0 0 5.304 0l2.121-2.121a3.75 3.75 0 0 0 0-5.303l-.362-.362a.75.75 0 0 0-1.06 1.06l.362.362a2.25 2.25 0 0 1 0 3.182l-2.122 2.122a2.25 2.25 0 1 1-3.182-3.182l1.07-1.07a.75.75 0 1 0-1.062-1.06l-1.069 1.069a3.75 3.75 0 0 0 0 5.303Z"/></svg>',
    code: '',
    color: '<svg viewBox="0 0 20 20" width="16" height="16"><path fill="currentColor" fill-rule="evenodd" d="M5 3a.75.75 0 0 0 0 1.5h2.69l-5.013 5.012a1.75 1.75 0 0 0 0 2.475l4.086 4.086a1.75 1.75 0 0 0 2.474 0l6.543-6.543a.75.75 0 0 0 0-1.06l-4.793-4.793-.013-.014-.444-.443a.75.75 0 0 0-.53-.22H5Zm4.921 1.732.799.798.009.01 3.46 3.46-1.69 1.69-1.865-1.867a1.25 1.25 0 0 0-1.768 0l-1.293 1.293a1.25 1.25 0 0 0 0 1.768l1.866 1.866-1.262 1.262a.25.25 0 0 1-.354 0l-4.086-4.085a.25.25 0 0 1 0-.354l5.836-5.836a.25.25 0 0 1 .348-.005Zm.579 7.957.94-.94-1.69-1.688-.94.939 1.69 1.69Z"/><path fill="currentColor" d="M17 15a1.5 1.5 0 1 1-3 0c0-.53.614-2.122 1.057-3.2a.476.476 0 0 1 .886 0c.443 1.078 1.057 2.67 1.057 3.2Z"/></svg>',
    eye: '<svg viewBox="0 0 20 20" width="14" height="14"><path fill="currentColor" d="M3 3.7 16.3 17l-1.1 1.1-2.2-2.2A9 9 0 0 1 2.2 10a9 9 0 0 1 3.2-3.8L1.9 2.6 3 1.5zm7 3.2 4.6 4.6a4 4 0 0 0-4.6-4.6zM10 6a4 4 0 0 1 4 4c0 .3 0 .6-.1.9l2.4 2.4A9 9 0 0 0 17.8 10 9 9 0 0 0 8.7 5.2L10.6 7A4 4 0 0 1 10 6z"/></svg>',
    chevron: '<svg viewBox="0 0 20 20" width="16" height="16"><path fill="currentColor" d="M7.2 4.7 12.5 10l-5.3 5.3-1.1-1.1L10.3 10 6.1 5.8z"/></svg>',
  };
  if (kind === 'code') {
    icon.textContent = '</>';
    return icon;
  }
  icon.innerHTML = svg[kind] || svg.section;
  return icon;
}

function g1EditorRow(name, href, children, icon) {
  const item = g1Node('div', '', 'g1-editor-sec' + (children ? ' is-branch' : ''));
  const bar = g1Node('div', '', 'g1-editor-sec__bar');
  if (children) {
    const toggle = g1Node('button', '', 'g1-editor-sec__toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', name);
    toggle.append(g1EditorIcon('chevron'));
    const blocks = g1Node('div', '', 'g1-editor-sec__blocks');
    blocks.hidden = true;
    toggle.addEventListener('click', () => {
      const next = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(next));
      blocks.hidden = !next;
    });
    bar.append(toggle);
    for (const child of children) {
      const row = g1Node('a', '', 'g1-editor-block' + (child[2] ? ' is-disabled' : ''));
      row.href = '#' + child[0];
      row.translate = false;
      if (child[2]) row.append(g1EditorIcon('eye'));
      row.append(g1Live(child[1], 'span'));
      blocks.append(row);
    }
    item.append(bar, blocks);
  } else {
    bar.append(g1Node('span', '', 'g1-editor-chevron-gap'));
    item.append(bar);
  }
  bar.append(g1EditorIcon(icon || 'section'));
  const link = g1Node('a', name, 'g1-editor-sec__link');
  link.href = href || '#g1-preview';
  link.translate = false;
  bar.append(link);
  return item;
}

function g1AddSectionButton() {
  const button = g1Node('button', '', 'g1-editor-add');
  button.type = 'button';
  const icon = g1Node('span', '', 'g1-editor-add__icon');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="10" cy="10" r="7"/><path d="M10 6.4v7.2M6.4 10h7.2" stroke-linecap="round"/></svg>';
  button.append(icon, g1Live('Add section', 'span'));
  return button;
}

function g1BuildEditorSidebar() {
  const aside = g1Node('aside', '', 'g1-editor-sidebar');
  aside.id = 'g1-editor-sidebar';
  aside.setAttribute('aria-label', 'Theme Editor');
  const head = g1Node('div', '', 'g1-editor-sidebar__head');
  head.append(g1Live('dreame-flagship-product', 'strong'));
  head.append(g1Live('dreame-vn-main-3Dec-15pm-...', 'span'));
  aside.append(head);
  const list = g1Node('nav', '', 'g1-editor-sidebar__list');
  list.append(g1EditorRow('Thông tin sản phẩm Dreame', '#g1-buy', g1SchemaBlocks, 'section'));
  list.append(g1EditorRow('Menu sản phẩm', '#g1-menu', null, 'link'));
  list.append(g1EditorRow('Mô tả (khi chưa có nội dung flagship)', '#g1-desc', null, 'code'));
  for (const key of ['1', '2', '3', '4', '5', '6']) {
    const blocks = g1CmsBlocks.filter(block => block.group === key).map(block => [g1CmsId(block), block.block]);
    list.append(g1EditorRow(g1EditorSections[key], '#g1-tab-' + key, blocks, 'content'));
  }
  list.append(g1EditorRow('Đánh giá khách hàng', '#g1-reviews', [['g1-reviews-widget', 'Judge.me review widget']], 'section'));
  list.append(g1AddSectionButton());
  aside.append(list);
  const footer = g1Node('div', '', 'g1-editor-foot');
  footer.append(g1Live('Footer Group', 'p', 'g1-editor-group'));
  footer.append(g1AddSectionButton());
  footer.append(g1EditorRow('Footer', '', [['g1-not-product', 'Không phải nội dung sản phẩm']], 'section'));
  aside.append(footer);
  const themeRows = g1Node('div', '', 'g1-editor-theme');
  themeRows.append(g1EditorRow('Color swatches', '', [['g1-not-product', 'Không phải nội dung sản phẩm']], 'color'));
  themeRows.append(g1EditorRow('Quick view popup', '', [['g1-not-product', 'Không phải nội dung sản phẩm']], 'section'));
  themeRows.append(g1EditorRow('Quick add drawer', '', null, 'section'));
  themeRows.append(g1EditorRow('Cookies banner', '', null, 'section'));
  aside.append(themeRows);
  const marker = g1Node('span');
  marker.id = 'g1-not-product';
  marker.hidden = true;
  aside.append(marker);
  const widget = g1Node('span');
  widget.id = 'g1-reviews-widget';
  widget.hidden = true;
  aside.append(widget);
  document.body.append(aside);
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
  g1PolishEditorLabels();
  document.addEventListener('hb-language-change', g1PolishEditorLabels);
  g1MountCmsDetails();
  document.querySelector('[data-g3-open-fields]')?.addEventListener('click', event => {
    const current = document.getElementById('hb-jump')?.value.replace(/^sec-/, '');
    const block = g1CmsBlocks.find(item => item.id.toLowerCase().replace(/[^a-z0-9]+/g, '-') === current);
    if (!block) return;
    event.stopImmediatePropagation();
    g1FieldBrowser.open(block.id.toLowerCase());
  }, true);
  document.addEventListener('hb-language-change', g1RefreshCmsLanguage);
  g1RefreshCmsLanguage();
}
