import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const cardVariants = cva('rounded-ui border border-rule bg-surface', {
  variants: {
    interactive: {
      true: 'relative transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink focus-within:border-ink',
      false: '',
    },
  },
  defaultVariants: { interactive: false },
});

type CardProps = React.ComponentProps<'div'> & VariantProps<typeof cardVariants>;

export function Card({ className, interactive, ...props }: CardProps) {
  return <div className={cn(cardVariants({ interactive }), className)} {...props} />;
}

export function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('p-6 md:p-8', className)} {...props} />;
}
