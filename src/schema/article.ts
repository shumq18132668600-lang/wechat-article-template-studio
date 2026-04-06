import rawFieldRegistry from '../../docs/field-registry.json';

export type FieldKind = 'string' | 'richtext' | 'image' | 'image[]' | 'string[]';

export type ModuleType =
  | 'metaHeader'
  | 'heroBanner'
  | 'introCard'
  | 'sectionDivider'
  | 'singleImage'
  | 'imageText'
  | 'dualImage'
  | 'galleryStrip'
  | 'infoCard'
  | 'linkList'
  | 'posterBlock';

export interface ImageAsset {
  src: string;
  name: string;
}

interface BaseModule<TType extends ModuleType> {
  id: string;
  type: TType;
}

export interface MetaHeaderModule extends BaseModule<'metaHeader'> {
  category: string;
  issue: string;
  date: string;
  source: string;
}

export interface HeroBannerModule extends BaseModule<'heroBanner'> {
  image: ImageAsset;
  alt: string;
}

export interface IntroCardModule extends BaseModule<'introCard'> {
  title: string;
  body: string;
}

export interface SectionDividerModule extends BaseModule<'sectionDivider'> {
  label: string;
  icon: ImageAsset;
}

export interface SingleImageModule extends BaseModule<'singleImage'> {
  image: ImageAsset;
  caption: string;
}

export interface ImageTextModule extends BaseModule<'imageText'> {
  image: ImageAsset;
  title: string;
  body: string;
}

export interface DualImageModule extends BaseModule<'dualImage'> {
  leftImage: ImageAsset;
  rightImage: ImageAsset;
  caption: string;
}

export interface GalleryStripModule extends BaseModule<'galleryStrip'> {
  images: ImageAsset[];
}

export interface InfoCardModule extends BaseModule<'infoCard'> {
  title: string;
  body: string;
  image: ImageAsset;
}

export interface LinkListModule extends BaseModule<'linkList'> {
  title: string;
  items: string[];
}

export interface PosterBlockModule extends BaseModule<'posterBlock'> {
  image: ImageAsset;
}

export type ArticleModule =
  | MetaHeaderModule
  | HeroBannerModule
  | IntroCardModule
  | SectionDividerModule
  | SingleImageModule
  | ImageTextModule
  | DualImageModule
  | GalleryStripModule
  | InfoCardModule
  | LinkListModule
  | PosterBlockModule;

export interface ArticleDraft {
  version: 1;
  title: string;
  updatedAt: string;
  modules: ArticleModule[];
}

type RegistrySource = Record<string, Record<string, FieldKind>>;

const registrySource = rawFieldRegistry as RegistrySource;

export const moduleFieldRegistry: Record<ModuleType, Record<string, FieldKind>> = {
  metaHeader: registrySource.meta,
  heroBanner: registrySource.heroBanner,
  introCard: registrySource.introCard,
  sectionDivider: registrySource.sectionDivider,
  singleImage: registrySource.singleImage,
  imageText: registrySource.imageText,
  dualImage: registrySource.dualImage,
  galleryStrip: registrySource.galleryStrip,
  infoCard: registrySource.infoCard,
  linkList: registrySource.linkList,
  posterBlock: registrySource.posterBlock
};

export const moduleTitles: Record<ModuleType, string> = {
  metaHeader: 'Meta Header',
  heroBanner: 'Hero Banner',
  introCard: 'Intro Card',
  sectionDivider: 'Section Divider',
  singleImage: 'Single Image',
  imageText: 'Image + Text',
  dualImage: 'Dual Image',
  galleryStrip: 'Gallery Strip',
  infoCard: 'Info Card',
  linkList: 'Link List',
  posterBlock: 'Poster Block'
};

export const moduleOrder: ModuleType[] = [
  'metaHeader',
  'heroBanner',
  'introCard',
  'sectionDivider',
  'imageText',
  'singleImage',
  'dualImage',
  'galleryStrip',
  'infoCard',
  'linkList',
  'posterBlock'
];

export const fieldLabels: Record<string, string> = {
  alt: 'Alt Text',
  body: 'Body',
  caption: 'Caption',
  category: 'Category',
  date: 'Date',
  icon: 'Icon',
  image: 'Image',
  images: 'Images',
  issue: 'Issue',
  items: 'Link Items',
  label: 'Label',
  leftImage: 'Left Image',
  rightImage: 'Right Image',
  source: 'Source',
  title: 'Title'
};

export function createEmptyImageAsset(name = ''): ImageAsset {
  return {
    src: '',
    name
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function sanitizeString(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function sanitizeStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) {
    return fallback;
  }

  return value.filter((item): item is string => typeof item === 'string');
}

function sanitizeImageAsset(value: unknown, fallback: ImageAsset): ImageAsset {
  if (typeof value === 'string') {
    return {
      src: value,
      name: fallback.name
    };
  }

  if (!isRecord(value)) {
    return fallback;
  }

  return {
    src: sanitizeString(value.src, fallback.src),
    name: sanitizeString(value.name, fallback.name)
  };
}

function sanitizeImageArray(value: unknown, fallback: ImageAsset[]): ImageAsset[] {
  if (!Array.isArray(value)) {
    return fallback;
  }

  return value.map((item, index) =>
    sanitizeImageAsset(item, fallback[index] ?? createEmptyImageAsset(`Image ${index + 1}`))
  );
}

function sanitizeField(
  kind: FieldKind,
  value: unknown,
  fallback: string | string[] | ImageAsset | ImageAsset[]
): string | string[] | ImageAsset | ImageAsset[] {
  switch (kind) {
    case 'string':
    case 'richtext':
      return sanitizeString(value, fallback as string);
    case 'string[]':
      return sanitizeStringArray(value, fallback as string[]);
    case 'image':
      return sanitizeImageAsset(value, fallback as ImageAsset);
    case 'image[]':
      return sanitizeImageArray(value, fallback as ImageAsset[]);
    default:
      return fallback;
  }
}

function mergeModuleWithTemplate(candidate: unknown, templateModule: ArticleModule): ArticleModule {
  if (!isRecord(candidate)) {
    return templateModule;
  }

  const nextModule = { ...templateModule } as Record<string, unknown>;
  const registry = moduleFieldRegistry[templateModule.type];

  Object.entries(registry).forEach(([fieldName, fieldKind]) => {
    nextModule[fieldName] = sanitizeField(
      fieldKind,
      candidate[fieldName],
      templateModule[fieldName as keyof ArticleModule] as string | string[] | ImageAsset | ImageAsset[]
    );
  });

  return nextModule as unknown as ArticleModule;
}

export function mergeDraftWithTemplate(candidate: unknown, template: ArticleDraft): ArticleDraft {
  if (!isRecord(candidate)) {
    return template;
  }

  const candidateModules = Array.isArray(candidate.modules)
    ? candidate.modules.filter(isRecord)
    : [];

  return {
    version: 1,
    title: sanitizeString(candidate.title, template.title),
    updatedAt: sanitizeString(candidate.updatedAt, template.updatedAt),
    modules: template.modules.map((templateModule, index) => {
      const byId = candidateModules.find(
        (module) => sanitizeString(module.id, '') === templateModule.id
      );
      const byOrder = candidateModules[index];
      const match =
        byId ??
        (byOrder && sanitizeString(byOrder.type, '') === templateModule.type ? byOrder : undefined);

      return mergeModuleWithTemplate(match, templateModule);
    })
  };
}
