'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('rules-copy-btn');
  const toast = document.getElementById('hb-toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2000);
  }

  function buildSummary(lang) {
    if (lang === 'vi') {
      return [
        'QUY CHUẨN MEDIA DREAME VN (DESKTOP & MOBILE)',
        '',
        '1. Định dạng, Dung lượng & Kích cỡ:',
        '- Ảnh tĩnh (Image): Ưu tiên WebP (dự phòng JPG; PNG chỉ dùng khi cần nền trong suốt). Khuyến nghị < 350 KB (thẻ/gallery < 200 KB) | Tối đa Shopify < 20 MB.',
        '- Ảnh động (GIF trong ô Ảnh): Tối đa < 20 MB (cả PC & Mobile — áp theo giới hạn ô Ảnh, không phải 40 MB).',
        '- Video (trong ô Video): MP4 (H.264), Full HD 1080p | Tối đa < 40 MB (cả PC & Mobile; video nền tự chạy không tiếng nên < 10–15 MB).',
        '- Kích cỡ: Xuất tách riêng bản Desktop & Mobile theo đúng kích thước và tỷ lệ trên Handbook (G1 / G2 / G3).',
        '',
        '2. Quy chuẩn đặt tên file:',
        '- Chữ thường, không dấu, không khoảng trắng, nối bằng dấu gạch ngang (-): [ten-san-pham]-[vi-tri-hoac-tinh-nang]-[pc|mob].[ext]',
        '- VD: dreame-h16-pro-steam-hero-pc.webp',
        '',
        '3. Quy tắc Upload & Alt Text (Content):',
        '- Upload 100% trực tiếp lên Shopify (Content → Files hoặc Theme Editor). Không dán link ảnh ngoài.',
        '- Ảnh tĩnh điền Alt text tiếng Việt tự nhiên (30–90 ký tự): tên sản phẩm + tính năng trong ảnh.',
        '',
        'Handbook: https://dreame-theme-handbook.vercel.app/rules/?lang=vi'
      ].join('\n');
    }

    return [
      'DREAME VN MEDIA STANDARDS (DESKTOP & MOBILE)',
      '',
      '1. Format, File Size & Dimensions:',
      '- Static Image: Prefer WebP (JPG fallback; PNG only for transparency). Target < 350 KB (cards/gallery < 200 KB) | Shopify max < 20 MB.',
      '- Animated GIF (Image Slot): Max < 20 MB (both PC & Mobile — follows Image upload cap, not 40 MB).',
      '- Video (Video Slot): MP4 (H.264), Full HD 1080p | Max < 40 MB (both PC & Mobile; muted autoplay loops ideally < 10–15 MB).',
      '- Dimensions: Export separate Desktop & Mobile files matching the Handbook ratios (G1 / G2 / G3).',
      '',
      '2. File Naming Convention:',
      '- Lowercase, no accents, no spaces, hyphen-separated: [model]-[section-or-feature]-[pc|mob].[ext]',
      '- Example: dreame-h16-pro-steam-hero-pc.webp',
      '',
      '3. Upload & Alt Text Rules (Content):',
      '- Upload 100% directly to Shopify (Content → Files or Theme Editor). Never paste external hotlinks.',
      '- Add concise Vietnamese Alt text (30–90 chars) for static images: product name + visual feature.',
      '',
      'Handbook: https://dreame-theme-handbook.vercel.app/rules/'
    ].join('\n');
  }

  copyBtn?.addEventListener('click', async () => {
    const lang = typeof handbookLanguage !== 'undefined' ? handbookLanguage.current() : 'en';
    const text = buildSummary(lang);
    try {
      await navigator.clipboard.writeText(text);
      showToast(lang === 'vi' ? 'Đã sao chép tóm tắt quy chuẩn Media' : 'Copied Media Standards summary');
    } catch {
      showToast(lang === 'vi' ? 'Không thể sao chép tự động' : 'Could not copy summary');
    }
  });
});
