import { useRef } from 'react';
import type { ImageAsset } from '../schema/article';

interface ImageInputProps {
  label: string;
  value: ImageAsset;
  onChange: (value: ImageAsset) => void;
}

export function ImageInput({ label, value, onChange }: ImageInputProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Unable to read file.'));
      reader.readAsDataURL(file);
    });

    onChange({
      src: dataUrl,
      name: file.name
    });

    event.target.value = '';
  }

  return (
    <div className="image-input">
      <div className="image-input-preview">
        {value.src ? <img src={value.src} alt={value.name || label} /> : <span>No image selected</span>}
      </div>
      <div className="image-input-actions">
        <button type="button" className="secondary-button" onClick={openFilePicker}>
          Upload
        </button>
        <button
          type="button"
          className="ghost-button"
          onClick={() =>
            onChange({
              src: '',
              name: ''
            })
          }
        >
          Clear
        </button>
      </div>
      <label className="field-label">
        <span>Image URL or Data URL</span>
        <textarea
          rows={3}
          value={value.src}
          onChange={(event) =>
            onChange({
              ...value,
              src: event.target.value
            })
          }
        />
      </label>
      <label className="field-label">
        <span>File Name</span>
        <input
          type="text"
          value={value.name}
          onChange={(event) =>
            onChange({
              ...value,
              name: event.target.value
            })
          }
        />
      </label>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFileChange}
      />
    </div>
  );
}
