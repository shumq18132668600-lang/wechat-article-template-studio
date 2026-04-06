import type { CSSProperties } from 'react';
import rawTokens from '../../docs/style-tokens.json';

export interface StyleTokens {
  pageBackground: string;
  cardBackground: string;
  textPrimary: string;
  textSecondary: string;
  linkColor: string;
  borderRadiusCard: number;
  spacingXs: number;
  spacingSm: number;
  spacingMd: number;
  spacingLg: number;
  spacingXl: number;
  contentWidthMobile: number;
}

export const tokens = rawTokens as StyleTokens;
export const baseFont = '"PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif';
export const serifFont = '"Noto Serif SC", "Source Han Serif SC", Georgia, serif';

export type InlineStyle = Record<string, string | number | undefined>;
export type StyleInput = InlineStyle | CSSProperties;

const unitlessProperties = new Set([
  'fontWeight',
  'lineHeight',
  'opacity',
  'flex',
  'flexGrow',
  'flexShrink',
  'zIndex'
]);

function normalizeStyleValue(key: string, value: string | number): string {
  if (typeof value === 'number' && !unitlessProperties.has(key)) {
    return `${value}px`;
  }

  return String(value);
}

export function toStyleString(style: StyleInput): string {
  return Object.entries(style as Record<string, string | number | undefined>)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => {
      const htmlKey = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
      return `${htmlKey}:${normalizeStyleValue(key, value as string | number)}`;
    })
    .join(';');
}

export const previewPageStyle: CSSProperties = {
  background: tokens.pageBackground,
  color: tokens.textPrimary,
  fontFamily: baseFont,
  padding: tokens.spacingLg,
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.spacingLg
};

export const roundedCardStyle: CSSProperties = {
  background: tokens.cardBackground,
  borderRadius: tokens.borderRadiusCard,
  padding: tokens.spacingLg,
  boxShadow: '0 12px 32px rgba(30, 50, 32, 0.08)'
};

export const imageStyle: CSSProperties = {
  width: '100%',
  display: 'block',
  borderRadius: 18,
  objectFit: 'cover'
};

export const captionStyle: CSSProperties = {
  margin: `${tokens.spacingSm}px 0 0`,
  color: tokens.textSecondary,
  fontSize: 12,
  lineHeight: 1.6
};

export const bodyTextStyle: CSSProperties = {
  margin: 0,
  color: tokens.textPrimary,
  fontSize: 14,
  lineHeight: 1.85
};

export const smallMetaTextStyle: CSSProperties = {
  margin: 0,
  color: tokens.textSecondary,
  fontSize: 12,
  lineHeight: 1.5,
  letterSpacing: 0.4
};

export const sectionTitleStyle: CSSProperties = {
  margin: 0,
  color: tokens.textPrimary,
  fontSize: 21,
  lineHeight: 1.35,
  fontFamily: serifFont,
  fontWeight: 700
};

export function createPlaceholderBoxStyle(minHeight: number): CSSProperties {
  return {
    borderRadius: 18,
    minHeight,
    background:
      'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(214,225,202,0.95) 100%)',
    border: '1px dashed rgba(107, 133, 90, 0.45)',
    color: tokens.textSecondary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: tokens.spacingMd,
    fontSize: 13
  };
}
