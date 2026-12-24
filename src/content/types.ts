import type { L } from '@/lib/i18n';

export type Metric =
  | { kind: 'range'; from: number; to: number; unit: string; decimals: number }
  | { kind: 'multiplier'; value: number; decimals: number }
  | { kind: 'text'; text: string };

export type DiagramId = 'retrieval' | 'lending' | 'tokens' | 'parking' | 'distill' | 'validation';
export type ProjectIcon = 'search' | 'store' | 'gauge' | 'car' | 'chip' | 'chart' | 'waves';

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: L;
  caption: L;
  /** Also shown on the project card. One landscape image or two portrait ones. A path uses that crop on the card. */
  cover?: boolean | string;
  /** Share of the row in the case-study gallery. Full width when unset. */
  span?: 'half' | 'third';
};

export type Decision = { title: L; body: L };

export type Project = {
  slug: string;
  visible: boolean;
  /** Entry in the experience register that backs this page. */
  evidence: string;
  title: string;
  year: string;
  icon: ProjectIcon;
  kind: L;
  /** One line on my part, shown on the card. */
  role: L;
  context: L;
  metric: Metric;
  metricLabel: L;
  diagram?: DiagramId;
  mine: L[];
  team: L[];
  decisions: Decision[];
  result: L;
  chart?: 'recall';
  limits: L;
  /** Names must match lib/tools.ts to get a logo; others render as text. */
  tools: string[];
  /** Real screenshots from the project. They lead the case-study page. */
  images?: ProjectImage[];
  link?: { href: string; label: L };
  privateNote?: L;
};
