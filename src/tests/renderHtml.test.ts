import { describe, expect, test } from 'vitest';
import { renderHtml } from '../export/renderHtml';
import { createDefaultDraft } from '../schema/defaultDraft';

describe('renderHtml', () => {
  test('renders inline styles and module content', () => {
    const html = renderHtml(createDefaultDraft());

    expect(html).toContain('<!doctype html>');
    expect(html).toContain('style="');
    expect(html).not.toContain('class=');
    expect(html).toContain('本期导读');
    expect(html).toContain('https://example.com/news-016');
  });
});
