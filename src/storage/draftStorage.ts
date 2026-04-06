import type { ArticleDraft } from '../schema/article';
import { mergeDraftWithTemplate } from '../schema/article';

const storageKey = 'wechat-article-template-studio:draft:v1';

export function loadDraft(template: ArticleDraft): ArticleDraft {
  if (typeof window === 'undefined') {
    return template;
  }

  const raw = window.localStorage.getItem(storageKey);

  if (!raw) {
    return template;
  }

  try {
    return mergeDraftWithTemplate(JSON.parse(raw), template);
  } catch {
    return template;
  }
}

export function saveDraft(draft: ArticleDraft) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(storageKey, JSON.stringify(draft));
}

export function clearDraft() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(storageKey);
}
