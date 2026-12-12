import { CountUp } from '@/components/motion/count-up';
import type { Metric } from '@/content/types';

export function MetricValue({ metric }: { metric: Metric }) {
  switch (metric.kind) {
    case 'range':
      return (
        <>
          <span className="tabular-nums">{metric.from.toFixed(metric.decimals)}{metric.unit}</span>
          <span aria-hidden="true" className="mx-2 text-muted">→</span>
          <CountUp from={metric.from} to={metric.to} decimals={metric.decimals} suffix={metric.unit} />
        </>
      );
    case 'multiplier':
      return <CountUp from={0} to={metric.value} decimals={metric.decimals} suffix="x" />;
    case 'text':
      return <>{metric.text}</>;
  }
}
