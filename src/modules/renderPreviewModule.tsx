import type { ReactNode } from 'react';
import type { ArticleModule, ImageAsset } from '../schema/article';
import { splitRichText } from './text';
import {
  bodyTextStyle,
  captionStyle,
  createPlaceholderBoxStyle,
  imageStyle,
  previewPageStyle,
  roundedCardStyle,
  sectionTitleStyle,
  smallMetaTextStyle,
  tokens
} from './moduleStyles';

function renderParagraphs(value: string): ReactNode {
  return splitRichText(value).map((paragraph, index) => (
    <p
      key={`${paragraph.slice(0, 8)}-${index}`}
      style={{
        ...bodyTextStyle,
        marginTop: index === 0 ? 0 : tokens.spacingSm
      }}
    >
      {paragraph}
    </p>
  ));
}

function renderImage(asset: ImageAsset, fallbackLabel: string, minHeight: number): ReactNode {
  if (!asset.src) {
    return <div style={createPlaceholderBoxStyle(minHeight)}>{fallbackLabel}</div>;
  }

  return <img src={asset.src} alt={fallbackLabel} style={imageStyle} />;
}

export function renderPreviewModule(module: ArticleModule): ReactNode {
  switch (module.type) {
    case 'metaHeader':
      return (
        <section
          style={{
            ...roundedCardStyle,
            padding: `${tokens.spacingMd}px ${tokens.spacingLg}px`,
            display: 'flex',
            flexDirection: 'column',
            gap: tokens.spacingSm
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: tokens.spacingSm
            }}
          >
            <span
              style={{
                background: '#d6e7d7',
                color: '#33573c',
                borderRadius: 999,
                padding: '6px 12px',
                fontSize: 12,
                fontWeight: 700
              }}
            >
              {module.category}
            </span>
            <p style={smallMetaTextStyle}>{module.issue}</p>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: tokens.spacingSm,
              flexWrap: 'wrap'
            }}
          >
            <p style={smallMetaTextStyle}>{module.date}</p>
            <p style={smallMetaTextStyle}>{module.source}</p>
          </div>
        </section>
      );

    case 'heroBanner':
      return (
        <section style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm }}>
          {renderImage(module.image, module.alt || 'Hero banner', 220)}
        </section>
      );

    case 'introCard':
      return (
        <section style={roundedCardStyle}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm }}>
            <h2 style={sectionTitleStyle}>{module.title}</h2>
            <div>{renderParagraphs(module.body)}</div>
          </div>
        </section>
      );

    case 'sectionDivider':
      return (
        <section
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: tokens.spacingMd
          }}
        >
          <div style={{ width: 62, flexShrink: 0 }}>{renderImage(module.icon, module.label, 48)}</div>
          <div
            style={{
              height: 1,
              flexGrow: 1,
              background: 'rgba(113, 136, 89, 0.3)'
            }}
          />
          <p
            style={{
              margin: 0,
              color: '#64803d',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1.2
            }}
          >
            {module.label}
          </p>
        </section>
      );

    case 'singleImage':
      return (
        <section>
          {renderImage(module.image, module.caption || 'Single image', 220)}
          {module.caption ? <p style={captionStyle}>{module.caption}</p> : null}
        </section>
      );

    case 'imageText':
      return (
        <section
          style={{
            ...roundedCardStyle,
            display: 'grid',
            gridTemplateColumns: '1.1fr 1.3fr',
            gap: tokens.spacingMd,
            alignItems: 'stretch'
          }}
        >
          <div>{renderImage(module.image, module.title || 'Image text block', 200)}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm }}>
            <h2 style={{ ...sectionTitleStyle, fontSize: 18 }}>{module.title}</h2>
            <div>{renderParagraphs(module.body)}</div>
          </div>
        </section>
      );

    case 'dualImage':
      return (
        <section style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: tokens.spacingSm
            }}
          >
            {renderImage(module.leftImage, 'Left image', 170)}
            {renderImage(module.rightImage, 'Right image', 170)}
          </div>
          {module.caption ? <p style={captionStyle}>{module.caption}</p> : null}
        </section>
      );

    case 'galleryStrip':
      return (
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: tokens.spacingSm
          }}
        >
          {module.images.map((image, index) => (
            <div key={`${image.name}-${index}`}>{renderImage(image, `Gallery image ${index + 1}`, 100)}</div>
          ))}
        </section>
      );

    case 'infoCard':
      return (
        <section
          style={{
            ...roundedCardStyle,
            display: 'grid',
            gridTemplateColumns: '96px 1fr',
            gap: tokens.spacingMd,
            alignItems: 'center'
          }}
        >
          <div>{renderImage(module.image, module.title || 'Info image', 96)}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm }}>
            <h2 style={{ ...sectionTitleStyle, fontSize: 18 }}>{module.title}</h2>
            <div>{renderParagraphs(module.body)}</div>
          </div>
        </section>
      );

    case 'linkList':
      return (
        <section style={roundedCardStyle}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacingSm }}>
            <h2 style={{ ...sectionTitleStyle, fontSize: 18 }}>{module.title}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {module.items.map((item, index) => (
                <a
                  key={`${item}-${index}`}
                  href={item}
                  style={{
                    color: '#2f6fb3',
                    fontSize: 14,
                    lineHeight: 1.65,
                    textDecoration: 'none',
                    wordBreak: 'break-all'
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </section>
      );

    case 'posterBlock':
      return (
        <section
          style={{
            ...roundedCardStyle,
            padding: tokens.spacingSm
          }}
        >
          {renderImage(module.image, 'Poster block', 320)}
        </section>
      );

    default:
      return <section style={previewPageStyle}>Unsupported module</section>;
  }
}
