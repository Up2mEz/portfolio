import type { CSSProperties } from 'react';
import { getTool } from '@/lib/tools';
import { cn } from '@/lib/utils';

type Props = { name: string; className?: string };

/** Official Simple Icons path in muted ink, switching to the brand color on hover. Tools without a logo render as text. */
export function TechLogo({ name, className }: Props) {
  const tool = getTool(name);
  const style = tool.icon ? ({ '--brand': `#${tool.icon.hex}` } as CSSProperties) : undefined;
  return (
    <span className={cn('group/logo inline-flex items-center gap-2 text-sm', className)} style={style}>
      {tool.icon ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] shrink-0 fill-current text-muted transition-colors duration-150 group-hover/logo:text-(--brand)">
          <path d={tool.icon.path} />
        </svg>
      ) : null}
      <span>{name}</span>
    </span>
  );
}
