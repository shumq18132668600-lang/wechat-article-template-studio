interface ActionPanelProps {
  updatedAt: string;
  onExportHtml: () => void;
  onCopyHtml: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => Promise<void>;
  onResetDraft: () => void;
  statusMessage: string;
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Unknown';
  }

  return date.toLocaleString('zh-CN', {
    hour12: false
  });
}

export function ActionPanel({
  updatedAt,
  onExportHtml,
  onCopyHtml,
  onExportJson,
  onImportJson,
  onResetDraft,
  statusMessage
}: ActionPanelProps) {
  return (
    <section className="panel panel-actions">
      <div className="panel-header">
        <div>
          <p className="panel-eyebrow">Right Panel</p>
          <h2>Actions</h2>
        </div>
        <span className="panel-chip">v1</span>
      </div>

      <div className="actions-stack">
        <article className="action-card">
          <h3>Draft State</h3>
          <p>Auto-saved to localStorage.</p>
          <p className="action-meta">Last updated: {formatDate(updatedAt)}</p>
        </article>

        <article className="action-card">
          <h3>Export</h3>
          <div className="action-buttons">
            <button type="button" onClick={onExportHtml}>
              Export HTML
            </button>
            <button type="button" className="secondary-button" onClick={onCopyHtml}>
              Copy HTML
            </button>
            <button type="button" className="secondary-button" onClick={onExportJson}>
              Export JSON
            </button>
          </div>
        </article>

        <article className="action-card">
          <h3>Import</h3>
          <label className="upload-tile">
            <span>Import draft JSON</span>
            <input
              type="file"
              accept="application/json"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (file) {
                  await onImportJson(file);
                }
                event.target.value = '';
              }}
            />
          </label>
        </article>

        <article className="action-card">
          <h3>Reset</h3>
          <button type="button" className="ghost-button" onClick={onResetDraft}>
            Reset to default template
          </button>
        </article>

        <article className="action-card">
          <h3>Status</h3>
          <p>{statusMessage}</p>
        </article>
      </div>
    </section>
  );
}
