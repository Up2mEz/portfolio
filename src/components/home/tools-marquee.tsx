import { TechLogo } from '@/components/brand/tech-logo';
import { ui } from '@/content/site';
import { marqueeTools } from '@/lib/tools';
import type { Locale } from '@/lib/i18n';

function Row({ dup = false }: { dup?: boolean }) {
  return (
    <ul className={`flex shrink-0 items-center gap-10 pr-10 ${dup ? 'marquee-dup' : ''}`} aria-hidden={dup || undefined}>
      {marqueeTools.map((t) => (
        <li key={t.name}><TechLogo name={t.name} className="text-base" /></li>
      ))}
    </ul>
  );
}

export function ToolsMarquee({ locale }: { locale: Locale }) {
  return (
    <section aria-label={ui.toolsLabel[locale]} className="border-y border-white/70 bg-surface/45 py-4">
      <div className="marquee">
        <div className="marquee-track">
          <Row />
          <Row dup />
        </div>
      </div>
    </section>
  );
}
