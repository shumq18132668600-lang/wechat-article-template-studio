import { describe, expect, test } from 'vitest';
import { createDefaultDraft } from '../schema/defaultDraft';
import { moduleOrder } from '../schema/article';

describe('createDefaultDraft', () => {
  test('includes every v1 module type in the fixed order', () => {
    const draft = createDefaultDraft();
    const moduleTypes = draft.modules.map((module) => module.type);

    expect(moduleTypes).toEqual(moduleOrder);
  });
});
