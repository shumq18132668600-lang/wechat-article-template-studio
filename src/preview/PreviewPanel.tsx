import type { ArticleDraft } from '../schema/article';
import { ModuleRenderer } from './ModuleRenderer';
import { previewPageStyle, tokens } from '../modules/moduleStyles';

interface PreviewPanelProps {
  draft: ArticleDraft;
}

export function PreviewPanel({ draft }: PreviewPanelProps) {
  return (
    <section className="panel panel-preview">
      <div className="panel-header">
        <div>
          <p className="panel-eyebrow">Center Panel</p>
          <h2>Mobile Preview</h2>
        </div>
        <span className="panel-chip">{tokens.contentWidthMobile}px</span>
      </div>
      <div className="mobile-preview-shell">
        <div className="mobile-preview-frame">
          <div style={{ ...previewPageStyle, minHeight: '100%' }}>
            {draft.modules.map((module) => (
              <ModuleRenderer key={module.id} module={module} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
