import { containerClass } from '@/components/layout/section';
import { person } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule py-6 text-sm text-muted">
      <div className={containerClass}>© 2026 {person.name}</div>
    </footer>
  );
}
