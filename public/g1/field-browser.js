'use strict';

function prepareG1CmsFieldBrowser(configs) {
  const sections = configs.map(config => {
    const root = document.querySelector(config.sel);
    const mediaKeys = root ? Array.from(root.querySelectorAll('[data-g3-media]'), el => el.dataset.g3Media) : [];
    return {
      ...config,
      markup: root ? root.outerHTML : '',
      fieldIds: new Set(root ? Array.from(root.querySelectorAll('[data-g3-field]'), element => element.dataset.g3Field) : []),
      mediaKeys,
    };
  });
  return {
    sections,
    sectionData(section) {
      const block = section.cms;
      const vi = handbookLanguage.current() === 'vi';
      const media = new Map();
      for (const spec of section.specs || []) {
        const key = spec.sel?.match(/"([^"]+)"/)?.[1];
        if (key) media.set(key, spec);
      }
      if (block.id === '1.2' && media.has('1.2-0')) {
        media.set('1.2-0', { ...media.get('1.2-0'), slot: vi ? 'Lưới tính năng nổi bật (9 ô)' : 'Feature grid (9 tiles)' });
      }
      const allMedia = section.mediaKeys || [];
      const hasMobileField = (block.fields || []).some(f => /_mobile$/.test(f.code));
      const fields = (block.fields || []).map(field => {
        let binding = {};
        if (field.team === 'design' && allMedia.length) {
          let slots = allMedia;
          if (block.id === 'Buy' && field.code === 'media') slots = allMedia.filter(k => k.startsWith('buy-') && !k.startsWith('buy-swatch-'));
          else if (block.id === '6.1' && field.code === 'box_overview') slots = allMedia.filter(k => k === '6.1-overview');
          else if (block.id === '6.1' && field.code === 'image_large') slots = allMedia.filter(k => k.startsWith('6.1-large-'));
          else if (block.id === '6.1' && field.code === 'image') slots = allMedia.filter(k => /^6\.1-\d+$/.test(k));
          else if (block.id === '1.3' && field.code === 'image') slots = allMedia.filter(k => /^1\.3-[135]$/.test(k));
          if (!slots.length) slots = allMedia;
          const viewport = /_mobile$/.test(field.code) ? 'mobile'
            : (field.code === 'image_desktop' || (hasMobileField && (field.code === 'image' || field.code === 'video'))) ? 'desktop'
            : null;
          let info = '';
          if (block.id === '1.2' && field.code === 'image_desktop') {
            info = vi
              ? 'Ô 1, 3, 8, 9: 1600 × 1344 · Ô 2 (dọc): 1600 × 2400 · Ô 4, 5: 1600 × 1068 · Ô 6, 7: 1600 × 784 px'
              : 'Tiles 1, 3, 8, 9: 1600 × 1344 · Tile 2 (tall): 1600 × 2400 · Tiles 4, 5: 1600 × 1068 · Tiles 6, 7: 1600 × 784 px';
          } else if (block.id === '1.2' && field.code === 'image_mobile') {
            info = '1200 × 1800 px (2:3)';
          } else {
            const seenSizes = [];
            for (const sKey of slots) {
              const sp = media.get(sKey);
              if (!sp) continue;
              const val = viewport === 'mobile' && sp.mb ? sp.mb + ' px'
                : viewport === 'desktop' ? sp.pc + ' px'
                : sp.mb ? sp.pc + ' px / ' + sp.mb + ' px' : sp.pc + ' px';
              if (val && !seenSizes.includes(val)) seenSizes.push(val);
            }
            info = seenSizes.join(' · ');
          }
          binding = { media: slots[0], slots, viewport, info };
        }
        return {
          label: field.label,
          id: field.code,
          team: field.team,
          type: 'cms',
          example: (field.req ? (vi ? 'Bắt buộc. ' : 'Required. ') : '') + (vi ? field.doesVi : field.doesEn),
          showId: true,
          ...binding,
        };
      });
      const hasMetafield = /^custom\./.test(block.meta || '');
      const moPart = block.mo && block.mo !== '—' ? (' · Metaobject: ' + block.mo) : '';
      const pathNote = hasMetafield
        ? (vi
          ? 'Sản phẩm → Metafields → ' + block.metaLabel + ' (' + block.meta + moPart + '). ' + block.entryVi
          : 'Product → Metafields → ' + block.metaLabel + ' (' + block.meta + moPart + '). ' + block.entryEn)
        : (vi
          ? 'File section: ' + block.liquid + '. ' + block.entryVi
          : 'Section file: ' + block.liquid + '. ' + block.entryEn);
      return {
        fields,
        media,
        note: pathNote,
        mapping: { name: (vi ? block.themeVi : block.themeEn) + ' › ' + block.block, path: '' },
      };
    },
  };
}

function prepareG1FieldBrowser(configs) {
  const data = new Map();
  const renderFields = {
    3: [['section.settings.product_name', '.g3-nav__brand'], ['block.settings.label', '.g3-nav__links a']],
    4: [['section.settings.heading', 'h2'], ['section.settings.subtitle', '.g3-hero__copy p']],
    5: [['section.settings.heading', 'h2'], ['block.settings.heading', '.g1-card h3']],
    8: [['section.settings.heading', 'h2']],
    14: [['section.settings.heading', 'h2'], ['section.settings.body', '.g1-side-reach p'], ['block.settings.number', '.g1-sidereach-stats dd'], ['block.settings.label', '.g1-sidereach-stats dt']],
    16: [['section.settings.heading', 'h2']],
    21: [['section.settings.heading', 'h2'], ['block.settings.heading', '.g1-card h3']],
    24: [['section.settings.heading', 'h2'], ['section.settings.product_label', '.g1-pack-hero figcaption'], ['block.settings.name', '.g1-pack-items figcaption']],
    25: [['section.settings.heading', 'h2'], ['block.settings.label', '.g3-spec-table dt'], ['block.settings.value', '.g3-spec-table dd']],
    26: [['section.settings.heading', 'h2'], ['block.settings.question', '.g3-faq summary'], ['block.settings.answer', '.g3-faq p']],
  };

  function addTargets(root, selector, id) {
    if (!selector) return;
    for (const element of root.querySelectorAll(selector)) {
      if (!element.dataset.g3Field) element.dataset.g3Field = id;
    }
  }

  function workbookSelector(label) {
    if (/section.*(?:title|heading)|^(?:title|heading)$/i.test(label)) return 'h2';
    if (/tab label/i.test(label)) return '[data-g3-tab]';
    if (/accordion.*title|item title/i.test(label)) return '.g1-accordion__controls button';
    if (/review|quote/i.test(label)) return '.g1-press-grid .g3-quote p';
    if (/source|publisher|channel/i.test(label)) return '.g1-press-grid h3, .g1-expert-channel h3';
    if (/card.*(?:title|label)|item name/i.test(label)) return 'article h3, figcaption';
    if (/subtitle|body|description/i.test(label)) return '.g1-block__inner > p, article p';
    return '';
  }

  function mediaBinding(key, fieldId, assets) {
    const indices = assets.map((asset, i) => i);
    const desktop = 'desktop';
    const mobile = 'mobile';
    const name = fieldId.split('.').at(-1);
    let slots = [];
    let viewport = null;
    if (key === 2 && fieldId === 'product.media') slots = indices;
    else if (key === 4 && /^image_(desktop|mobile)$/.test(name)) {
      slots = [0];
      viewport = name.endsWith('mobile') ? mobile : desktop;
    } else if ([5, 14, 21].includes(key) && ['image', 'image_mobile'].includes(name)) {
      slots = indices;
      viewport = name.endsWith('mobile') ? mobile : desktop;
    } else if ([8, 16].includes(key) && /^(video|image)_(desktop|mobile)$/.test(name)) {
      slots = indices.filter(i => (assets[i].type === 'Video') === name.startsWith('video'));
      viewport = name.endsWith('mobile') ? mobile : desktop;
    } else if (key === 24 && ['hero_image', 'icon'].includes(name)) {
      slots = name === 'hero_image' ? [0] : indices.filter(i => assets[i].role === 'Grid thumbnail');
    } else if (key === 25 && ['diagram', 'diagram_mobile'].includes(name)) {
      slots = [0];
      viewport = name.endsWith('mobile') ? mobile : desktop;
    }
    return { slots: slots.map(i => key + '-' + i), viewport };
  }

  const sections = configs.map((config, index) => {
    const key = index + 1;
    const section = g1Sections[index];
    const root = document.querySelector(config.sel);
    const assets = g1Media[key] ?? [];
    const verified = g1ShopifyFields[key] ?? [];
    function mediaInfo(slot, viewport) {
      const asset = assets[Number(slot?.split('-').at(-1))];
      if (!asset) return '';
      const dimension = source => g1Size(source) + ' px · ' + source.ratio;
      if (viewport) return dimension(asset[viewport]);
      return asset.desktop.url === asset.mobile.url ? dimension(asset.desktop)
        : dimension(asset.desktop) + ' / ' + dimension(asset.mobile);
    }
    const fields = verified.map(([label, id, group, team]) => {
      const binding = mediaBinding(key, id, assets);
      return { label, id, group, team, type: 'verified', media: binding.slots[0], info: mediaInfo(binding.slots[0], binding.viewport), ...binding };
    });
    const usSectionId = g1USAudit.sections[String(key)];
    if (usSectionId) {
      const provenance = {
        label: 'US Shopify section',
        id: usSectionId,
        example: 'Live PDP DOM on 2026-11-25. This is the section element id, not a Liquid setting.',
      };
      fields.push({ ...provenance, team: 'design' }, { ...provenance, team: 'content' });
    }
    if (key === 1) {
      fields.push({ label: 'Product title', id: 'product.title', team: 'content', example: 'Products → Title' });
      addTargets(root, 'h1', 'product.title');
    }
    if (key === 2) {
      const binding = mediaBinding(key, 'product.media', assets);
      fields.push({ label: 'Products → Media', id: 'product.media', team: 'design', media: binding.slots[0], ...binding });
      fields.push({ label: 'Alt text', id: 'media.alt', team: 'content', example: 'Alt text for each media item' });
    }

    for (const [id, selector] of renderFields[key] ?? []) {
      if (fields.some(field => field.id === id)) addTargets(root, selector, id);
    }
    const workbook = section.fields.map((field, i) => ({
      id: section.id + '-brief-' + i,
      label: field.name,
      team: field.kind === 'IN IMAGE' ? 'design' : 'content',
      showId: false,
      examples: [field.kind, field.location, field.limit].filter(Boolean),
    }));
    for (const field of workbook) {
      if (!verified.length) addTargets(root, workbookSelector(field.label), field.id);
    }
    for (const [label, selector] of [['Section heading', 'h2'], ['Card title', 'article h3'], ['Tab label', '[data-g3-tab], .g1-accordion__controls button']]) {
      const unbound = Array.from(root.querySelectorAll(selector)).filter(node => !node.dataset.g3Field);
      if (!unbound.length) continue;
      const id = section.id + '-preview-' + label;
      fields.push({ label, id, team: 'content', showId: false });
      unbound.forEach(node => { node.dataset.g3Field = id; });
    }

    for (const [i, asset] of assets.entries()) {
      const slot = key + '-' + i;
      const covered = device => fields.some(field => field.slots?.includes(slot) && (!field.viewport || field.viewport === device));
      const media = { media: slot, team: 'design', showId: false };
      if (asset.role === 'Desktop feature art') {
        fields.push({ ...media, label: asset.label + ' · Desktop', id: 'g1-ref-' + slot + '-desktop', viewport: 'desktop', info: mediaInfo(slot, 'desktop') });
      } else if (!covered('desktop') && !covered('mobile') && asset.desktop.url === asset.mobile.url) {
        fields.push({ ...media, label: asset.label, id: 'g1-ref-' + slot, viewport: null, info: mediaInfo(slot, null) });
      } else {
        for (const device of ['desktop', 'mobile']) {
          if (covered(device)) continue;
          const label = asset.label + ' · ' + (device === 'desktop' ? 'Desktop' : 'Mobile');
          fields.push({ ...media, label, id: 'g1-ref-' + slot + '-' + device, viewport: device, info: mediaInfo(slot, device) });
        }
      }
    }
    data.set(config.id, {
      fields: fields.concat(workbook),
      media: new Map(config.specs.map(spec => [spec.sel.match(/"([^"]+)"/)[1], spec])),
      note: 'US section element id is verified from the live PDP DOM on 2026-11-25. Liquid setting IDs were not in that DOM.',
    });
    return {
      ...config,
      markup: root.outerHTML,
      fieldIds: new Set(Array.from(root.querySelectorAll('[data-g3-field]'), element => element.dataset.g3Field)),
    };
  });
  return { sections, sectionData: section => data.get(section.id) };
}
