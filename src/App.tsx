import { useEffect, useMemo, useState } from 'react';
import { ActionPanel } from './actions/ActionPanel';
import { FieldEditorPanel } from './editor/FieldEditorPanel';
import { renderHtml } from './export/renderHtml';
import { PreviewPanel } from './preview/PreviewPanel';
import type { ArticleDraft, ArticleModule, ImageAsset } from './schema/article';
import { mergeDraftWithTemplate } from './schema/article';
import { createDefaultDraft } from './schema/defaultDraft';
import { clearDraft, loadDraft, saveDraft } from './storage/draftStorage';

type EditableValue = string | string[] | ImageAsset | ImageAsset[];

function downloadTextFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], {
    type
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function withUpdatedTimestamp(draft: ArticleDraft): ArticleDraft {
  return {
    ...draft,
    updatedAt: new Date().toISOString()
  };
}

export default function App() {
  const [draft, setDraft] = useState<ArticleDraft>(() => {
    const template = createDefaultDraft();
    return loadDraft(template);
  });
  const [statusMessage, setStatusMessage] = useState(
    'Ready. Replace text or upload local images from the left panel.'
  );

  const htmlOutput = useMemo(() => renderHtml(draft), [draft]);

  useEffect(() => {
    saveDraft(draft);
  }, [draft]);

  function updateModuleField(moduleId: string, fieldName: string, value: EditableValue) {
    setDraft((currentDraft) =>
      withUpdatedTimestamp({
        ...currentDraft,
        modules: currentDraft.modules.map((module) =>
          module.id === moduleId
            ? ({
                ...module,
                [fieldName]: value
              } as ArticleModule)
            : module
        )
      })
    );
  }

  function handleExportHtml() {
    downloadTextFile('wechat-article.html', htmlOutput, 'text/html;charset=utf-8');
    setStatusMessage('HTML exported with inline styles only.');
  }

  async function handleCopyHtml() {
    try {
      await navigator.clipboard.writeText(htmlOutput);
      setStatusMessage('HTML copied to the clipboard.');
    } catch {
      setStatusMessage('Clipboard write failed. Use Export HTML instead.');
    }
  }

  function handleExportJson() {
    downloadTextFile(
      'wechat-article-draft.json',
      JSON.stringify(draft, null, 2),
      'application/json;charset=utf-8'
    );
    setStatusMessage('Draft JSON exported.');
  }

  async function handleImportJson(file: File) {
    try {
      const text = await file.text();
      const template = createDefaultDraft();
      const importedDraft = withUpdatedTimestamp(
        mergeDraftWithTemplate(JSON.parse(text), template)
      );
      setDraft(importedDraft);
      setStatusMessage(`Imported draft from ${file.name}.`);
    } catch {
      setStatusMessage('Invalid JSON import. The current draft was left unchanged.');
    }
  }

  function handleResetDraft() {
    const nextDraft = createDefaultDraft();
    clearDraft();
    setDraft(nextDraft);
    setStatusMessage('Draft reset to the default template.');
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-kicker">Fixed Newsletter Layout</p>
          <h1>{draft.title}</h1>
        </div>
        <p className="app-summary">
          Structured editor for one WeChat article style. Replace fields, preview on a mobile canvas,
          and export WeChat-friendly HTML.
        </p>
      </header>

      <main className="app-grid">
        <FieldEditorPanel draft={draft} onModuleFieldChange={updateModuleField} />
        <PreviewPanel draft={draft} />
        <ActionPanel
          updatedAt={draft.updatedAt}
          onExportHtml={handleExportHtml}
          onCopyHtml={handleCopyHtml}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetDraft={handleResetDraft}
          statusMessage={statusMessage}
        />
      </main>
    </div>
  );
}
