import type { ArticleDraft, FieldKind, ImageAsset } from '../schema/article';
import { fieldLabels, moduleFieldRegistry, moduleTitles } from '../schema/article';
import { FieldControl } from './FieldControl';

type EditableValue = string | string[] | ImageAsset | ImageAsset[];

interface FieldEditorPanelProps {
  draft: ArticleDraft;
  onModuleFieldChange: (moduleId: string, fieldName: string, value: EditableValue) => void;
}

export function FieldEditorPanel({ draft, onModuleFieldChange }: FieldEditorPanelProps) {
  return (
    <section className="panel panel-editor">
      <div className="panel-header">
        <div>
          <p className="panel-eyebrow">Left Panel</p>
          <h2>Field Editor</h2>
        </div>
        <span className="panel-chip">{draft.modules.length} modules</span>
      </div>
      <div className="editor-stack">
        {draft.modules.map((module) => {
          const registry = moduleFieldRegistry[module.type];

          return (
            <article key={module.id} className="module-card">
              <div className="module-card-header">
                <div>
                  <h3>{moduleTitles[module.type]}</h3>
                  <p>{module.type}</p>
                </div>
              </div>
              <div className="module-card-fields">
                {Object.entries(registry).map(([fieldName, fieldKind]) => (
                  <FieldControl
                    key={`${module.id}-${fieldName}`}
                    label={fieldLabels[fieldName] ?? fieldName}
                    kind={fieldKind as FieldKind}
                    value={module[fieldName as keyof typeof module] as EditableValue}
                    onChange={(value) => onModuleFieldChange(module.id, fieldName, value)}
                  />
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
