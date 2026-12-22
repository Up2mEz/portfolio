import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const cardVariants = cva('glass-card', {
  variants: {
    interactive: {
      true: 'transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-within:shadow-card-hover',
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
