import type { ArticleDraft, ArticleModule, ImageAsset } from '../schema/article';
import { splitRichText } from '../modules/text';
import {
  bodyTextStyle,
  captionStyle,
  createPlaceholderBoxStyle,
  imageStyle,
  roundedCardStyle,
  sectionTitleStyle,
  smallMetaTextStyle,
  tokens,
  toStyleString
} from '../modules/moduleStyles';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderParagraphs(value: string): string {
  return splitRichText(value)
    .map(
      (paragraph, index) =>
        `<p style="${toStyleString({
          ...bodyTextStyle,
          marginTop: index === 0 ? 0 : tokens.spacingSm
        })}">${escapeHtml(paragraph)}</p>`
    )
    .join('');
}

function renderImage(asset: ImageAsset, alt: string, minHeight: number): string {
  if (!asset.src) {
    return `<div style="${toStyleString(createPlaceholderBoxStyle(minHeight))}">${escapeHtml(alt)}</div>`;
  }

  return `<img src="${escapeHtml(asset.src)}" alt="${escapeHtml(alt)}" style="${toStyleString(
    imageStyle
  )}" />`;
}

function renderModule(module: ArticleModule): string {
  switch (module.type) {
    case 'metaHeader':
      return `
        <section style="${toStyleString({
          ...roundedCardStyle,
          padding: `${tokens.spacingMd}px ${tokens.spacingLg}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: tokens.spacingSm
        })}">
          <div style="${toStyleString({ display: 'inline-flex', alignItems: 'center', gap: tokens.spacingSm })}">
            <span style="${toStyleString({
              background: '#d6e7d7',
              color: '#33573c',
              borderRadius: 999,
              padding: '6px 12px',
              fontSize: 12,
              fontWeight: 700
            })}">${escapeHtml(module.category)}</span>
            <p style="${toStyleString(smallMetaTextStyle)}">${escapeHtml(module.issue)}</p>
          </div>
          <div style="${toStyleString({
            display: 'flex',
            justifyContent: 'space-between',
            gap: tokens.spacingSm,
            flexWrap: 'wrap'
          })}">
            <p style="${toStyleString(smallMetaTextStyle)}">${escapeHtml(module.date)}</p>
            <p style="${toStyleString(smallMetaTextStyle)}">${escapeHtml(module.source)}</p>
          </div>
        </section>
      `;
    case 'heroBanner':
      return `
        <section style="${toStyleString({ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm })}">
          ${renderImage(module.image, module.alt || 'Hero banner', 220)}
        </section>
      `;
    case 'introCard':
      return `
        <section style="${toStyleString(roundedCardStyle)}">
          <div style="${toStyleString({ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm })}">
            <h2 style="${toStyleString(sectionTitleStyle)}">${escapeHtml(module.title)}</h2>
            <div>${renderParagraphs(module.body)}</div>
          </div>
        </section>
      `;
    case 'sectionDivider':
      return `
        <section style="${toStyleString({ display: 'flex', alignItems: 'center', gap: tokens.spacingMd })}">
          <div style="${toStyleString({ width: 62, flexShrink: 0 })}">${renderImage(
            module.icon,
            module.label,
            48
          )}</div>
          <div style="${toStyleString({
            height: 1,
            flexGrow: 1,
            background: 'rgba(113, 136, 89, 0.3)'
          })}"></div>
          <p style="${toStyleString({
            margin: 0,
            color: '#64803d',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 1.2
          })}">${escapeHtml(module.label)}</p>
        </section>
      `;
    case 'singleImage':
      return `
        <section>
          ${renderImage(module.image, module.caption || 'Single image', 220)}
          ${module.caption ? `<p style="${toStyleString(captionStyle)}">${escapeHtml(module.caption)}</p>` : ''}
        </section>
      `;
    case 'imageText':
      return `
        <section style="${toStyleString({
          ...roundedCardStyle,
          display: 'grid',
          gridTemplateColumns: '1.1fr 1.3fr',
          gap: tokens.spacingMd,
          alignItems: 'stretch'
        })}">
          <div>${renderImage(module.image, module.title || 'Image text block', 200)}</div>
          <div style="${toStyleString({ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm })}">
            <h2 style="${toStyleString({ ...sectionTitleStyle, fontSize: 18 })}">${escapeHtml(module.title)}</h2>
            <div>${renderParagraphs(module.body)}</div>
          </div>
        </section>
      `;
    case 'dualImage':
      return `
        <section style="${toStyleString({ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm })}">
          <div style="${toStyleString({
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: tokens.spacingSm
          })}">
            ${renderImage(module.leftImage, 'Left image', 170)}
            ${renderImage(module.rightImage, 'Right image', 170)}
          </div>
          ${module.caption ? `<p style="${toStyleString(captionStyle)}">${escapeHtml(module.caption)}</p>` : ''}
        </section>
      `;
    case 'galleryStrip':
      return `
        <section style="${toStyleString({
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: tokens.spacingSm
        })}">
          ${module.images
            .map(
              (image, index) =>
                `<div>${renderImage(image, `Gallery image ${index + 1}`, 100)}</div>`
            )
            .join('')}
        </section>
      `;
    case 'infoCard':
      return `
        <section style="${toStyleString({
          ...roundedCardStyle,
          display: 'grid',
          gridTemplateColumns: '96px 1fr',
          gap: tokens.spacingMd,
          alignItems: 'center'
        })}">
          <div>${renderImage(module.image, module.title || 'Info image', 96)}</div>
          <div style="${toStyleString({ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm })}">
            <h2 style="${toStyleString({ ...sectionTitleStyle, fontSize: 18 })}">${escapeHtml(module.title)}</h2>
            <div>${renderParagraphs(module.body)}</div>
          </div>
        </section>
      `;
    case 'linkList':
      return `
        <section style="${toStyleString(roundedCardStyle)}">
          <div style="${toStyleString({ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm })}">
            <h2 style="${toStyleString({ ...sectionTitleStyle, fontSize: 18 })}">${escapeHtml(module.title)}</h2>
            <div style="${toStyleString({ display: 'flex', flexDirection: 'column', gap: 10 })}">
              ${module.items
                .map(
                  (item) =>
                    `<a href="${escapeHtml(item)}" style="${toStyleString({
                      color: '#2f6fb3',
                      fontSize: 14,
                      lineHeight: 1.65,
                      textDecoration: 'none',
                      wordBreak: 'break-all'
                    })}">${escapeHtml(item)}</a>`
                )
                .join('')}
            </div>
          </div>
        </section>
      `;
    case 'posterBlock':
      return `
        <section style="${toStyleString({
          ...roundedCardStyle,
          padding: tokens.spacingSm
        })}">
          ${renderImage(module.image, 'Poster block', 320)}
        </section>
      `;
    default:
      return '';
  }
}

export function renderHtml(draft: ArticleDraft): string {
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(draft.title)}</title>
  </head>
  <body style="${toStyleString({
    margin: 0,
    background: tokens.pageBackground
  })}">
    <main style="${toStyleString({
      maxWidth: tokens.contentWidthMobile,
      margin: '0 auto',
      padding: tokens.spacingLg,
      display: 'flex',
      flexDirection: 'column',
      gap: tokens.spacingLg,
      fontFamily: '"PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif',
      color: tokens.textPrimary,
      background: tokens.pageBackground
    })}">
      ${draft.modules.map((module) => renderModule(module)).join('')}
    </main>
  </body>
</html>`;
}
