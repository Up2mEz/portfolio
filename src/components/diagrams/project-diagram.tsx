import type { DiagramId } from '@/content/types';
import type { Locale } from '@/lib/i18n';
import { LendingFlow } from './lending-flow';
import { RetrievalDiagram } from './retrieval-diagram';
import { TokenBudget } from './token-budget';

export function ProjectDiagram({ id, locale }: { id: DiagramId; locale: Locale }) {
  switch (id) {
    case 'retrieval':
      return <RetrievalDiagram locale={locale} />;
    case 'lending':
      return <LendingFlow locale={locale} />;
    case 'tokens':
      return <TokenBudget locale={locale} />;
  }
}
