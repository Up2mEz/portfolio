import { cn } from '@/lib/utils';

type Props = { title: string; className?: string; children: React.ReactNode };

export function CaseSection({ title, className, children }: Props) {
  return (
    <section data-reveal className={cn('border-t border-rule pt-8', className)}>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
