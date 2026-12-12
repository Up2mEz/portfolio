import { cn } from '@/lib/utils';

export const containerClass = 'mx-auto w-full max-w-[1120px] px-5 md:px-8';

type Props = { id?: string; title?: string; intro?: string; className?: string; children: React.ReactNode };

export function Section({ id, title, intro, className, children }: Props) {
  return (
    <section id={id} className={cn(containerClass, 'pt-24', className)}>
      {title ? (
        <div data-reveal className="mb-10 max-w-[40rem]">
          <h2 className="text-[1.875rem] font-semibold leading-tight tracking-tight">{title}</h2>
          {intro ? <p className="mt-3 text-muted">{intro}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
