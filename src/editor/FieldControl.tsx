import type { FieldKind, ImageAsset } from '../schema/article';
import { createEmptyImageAsset } from '../schema/article';
import { ImageInput } from './ImageInput';

type FieldValue = string | string[] | ImageAsset | ImageAsset[];

interface FieldControlProps {
  label: string;
  kind: FieldKind;
  value: FieldValue;
  onChange: (value: FieldValue) => void;
}

export function FieldControl({ label, kind, value, onChange }: FieldControlProps) {
  if (kind === 'image') {
    return <ImageInput label={label} value={value as ImageAsset} onChange={onChange} />;
  }

  if (kind === 'image[]') {
    const items = value as ImageAsset[];

    return (
      <div className="array-field">
        <div className="array-field-header">
          <span>{label}</span>
          <button
            type="button"
            className="ghost-button"
            onClick={() => onChange([...items, createEmptyImageAsset(`Image ${items.length + 1}`)])}
          >
            Add Image
          </button>
        </div>
        <div className="array-field-list">
          {items.map((item, index) => (
            <div key={`${item.name}-${index}`} className="array-field-item">
              <div className="array-field-item-header">
                <strong>Image {index + 1}</strong>
                {items.length > 1 ? (
                  <button
                    type="button"
                    className="ghost-button"
                    onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <ImageInput
                label={`${label} ${index + 1}`}
                value={item}
                onChange={(nextValue) =>
                  onChange(items.map((existingItem, itemIndex) => (itemIndex === index ? nextValue : existingItem)))
                }
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'string[]') {
    const items = value as string[];

    return (
      <div className="array-field">
        <div className="array-field-header">
          <span>{label}</span>
          <button
            type="button"
            className="ghost-button"
            onClick={() => onChange([...items, ''])}
          >
            Add Item
          </button>
        </div>
        <div className="array-field-list">
          {items.map((item, index) => (
            <div key={`${label}-${index}`} className="array-field-item">
              <div className="array-field-item-header">
                <strong>Item {index + 1}</strong>
                {items.length > 1 ? (
                  <button
                    type="button"
                    className="ghost-button"
                    onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <input
                type="text"
                value={item}
                onChange={(event) =>
                  onChange(items.map((existingItem, itemIndex) => (itemIndex === index ? event.target.value : existingItem)))
                }
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'richtext') {
    return (
      <label className="field-label">
        <span>{label}</span>
        <textarea
          rows={6}
          value={value as string}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    );
  }

  return (
    <label className="field-label">
      <span>{label}</span>
      <input
        type="text"
        value={value as string}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
