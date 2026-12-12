import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react/dist/ssr';
import { CopyEmailButton } from '@/components/home/copy-email-button';
import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { person, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';

export function Contact({ locale }: { locale: Locale }) {
  return (
    <Section id="contact">
      <Card data-reveal>
        <CardContent className="grid gap-8 md:grid-cols-12 md:items-center md:p-10">
          <div className="md:col-span-5">
            <h2 className="text-[1.875rem] font-semibold leading-tight tracking-tight">{ui.contactTitle[locale]}</h2>
            <p className="mt-3 text-muted">{ui.contactBody[locale]}</p>
            <p className="mt-4 flex items-center gap-2 font-mono text-[0.95rem]">
              <EnvelopeSimple size={20} className="text-accent" aria-hidden="true" />
              <a href={`mailto:${person.email}`} className="inline-flex min-h-11 items-center hover:text-accent">{person.email}</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <CopyEmailButton email={person.email} label={ui.copy[locale]} doneLabel={ui.copied[locale]} />
            <Button asChild size="lg" variant="outline">
              <a href={person.github} rel="noopener"><GithubLogo size={20} aria-hidden="true" />GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={person.linkedin} rel="noopener"><LinkedinLogo size={20} aria-hidden="true" />LinkedIn<ArrowUpRight size={16} aria-hidden="true" /></a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Section>
  );
}
