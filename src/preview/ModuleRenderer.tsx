import type { ArticleModule } from '../schema/article';
import { renderPreviewModule } from '../modules/renderPreviewModule';

interface ModuleRendererProps {
  module: ArticleModule;
}

export function ModuleRenderer({ module }: ModuleRendererProps) {
  return <>{renderPreviewModule(module)}</>;
}
