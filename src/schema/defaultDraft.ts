import type { ArticleDraft, ImageAsset } from './article';
import { createEmptyImageAsset } from './article';

function encodeSvg(svg: string): string {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createPlaceholderImage(
  label: string,
  background: string,
  accent: string,
  width: number,
  height: number
): ImageAsset {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="${width}" height="${height}" rx="28" fill="${background}" />
      <rect x="20" y="20" width="${width - 40}" height="${height - 40}" rx="22" fill="#ffffff" opacity="0.5" />
      <circle cx="${Math.round(width * 0.2)}" cy="${Math.round(height * 0.28)}" r="${Math.round(
        height * 0.12
      )}" fill="${accent}" opacity="0.85" />
      <path d="M30 ${height - 40} Q ${Math.round(width * 0.34)} ${Math.round(
        height * 0.44
      )} ${Math.round(width * 0.56)} ${height - 70} T ${width - 30} ${height - 34}" stroke="${accent}" stroke-width="14" fill="none" stroke-linecap="round" />
      <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" fill="#294238" font-family="Segoe UI, Microsoft YaHei, sans-serif" font-size="${Math.max(
        20,
        Math.round(width / 12)
      )}" font-weight="700">${label}</text>
    </svg>
  `;

  return {
    src: encodeSvg(svg),
    name: `${label}.svg`
  };
}

export function createDefaultDraft(): ArticleDraft {
  return {
    version: 1,
    title: '绿色校园通讯模板',
    updatedAt: new Date().toISOString(),
    modules: [
      {
        id: 'meta-header',
        type: 'metaHeader',
        category: '校园简讯',
        issue: '第016期',
        date: '2026.04.06',
        source: 'Template Studio'
      },
      {
        id: 'hero-banner',
        type: 'heroBanner',
        image: createPlaceholderImage('头图', '#d9ebe0', '#7ab38c', 1080, 540),
        alt: '校园通讯头图'
      },
      {
        id: 'intro-card',
        type: 'introCard',
        title: '本期导读',
        body:
          '这一版编辑器针对固定的校园通讯样式构建，操作员只需要替换文案和图片即可生成新一期内容。\n\n左侧维护字段，中间实时预览，右侧负责导出 HTML 与 JSON 草稿。'
      },
      {
        id: 'section-divider',
        type: 'sectionDivider',
        label: '本周亮点',
        icon: createPlaceholderImage('分隔', '#eff6cf', '#9cbb3f', 240, 140)
      },
      {
        id: 'image-text-feature',
        type: 'imageText',
        image: createPlaceholderImage('图文', '#f4e5d0', '#d6984a', 720, 540),
        title: '讲座与分享',
        body:
          '使用 image + text 模块展示重点活动。这个区域适合放一张横图，并配两段简洁的介绍文字。\n\n导出的 HTML 会保留内联样式，便于粘贴到微信公众号后台。'
      },
      {
        id: 'single-image-highlight',
        type: 'singleImage',
        image: createPlaceholderImage('单图', '#dbe3f6', '#5f80ce', 720, 860),
        caption: '活动现场照片或海报摘要'
      },
      {
        id: 'dual-image-comparison',
        type: 'dualImage',
        leftImage: createPlaceholderImage('左图', '#eadbf3', '#9b69b2', 540, 540),
        rightImage: createPlaceholderImage('右图', '#d8eef0', '#4f9ca6', 540, 540),
        caption: '适合并排展示前后对比、活动花絮或两张重点图片'
      },
      {
        id: 'gallery-strip',
        type: 'galleryStrip',
        images: [
          createPlaceholderImage('图1', '#e8f1d8', '#87a94f', 360, 320),
          createPlaceholderImage('图2', '#f4e9cd', '#cb9759', 360, 320),
          createPlaceholderImage('图3', '#dae8f4', '#6191c8', 360, 320)
        ]
      },
      {
        id: 'info-card',
        type: 'infoCard',
        title: '报名提醒',
        body:
          '使用 info card 呈现时间、地点、报名方式等信息。\n\n如果某一块只需要文字说明，也可以保留图片占位，后续再替换成本地上传内容。',
        image: createPlaceholderImage('信息', '#f8efcf', '#b99a34', 360, 360)
      },
      {
        id: 'link-list',
        type: 'linkList',
        title: '延伸阅读',
        items: [
          'https://example.com/news-016',
          'https://example.com/event-registration',
          'https://example.com/weekly-highlights'
        ]
      },
      {
        id: 'poster-block',
        type: 'posterBlock',
        image: createPlaceholderImage('海报', '#e1ead0', '#7ca047', 1080, 1440)
      }
    ]
  };
}

export function createEmptyGalleryImage(index: number): ImageAsset {
  return createEmptyImageAsset(`Image ${index + 1}`);
}
