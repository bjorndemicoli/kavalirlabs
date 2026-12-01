import type { IconName } from '../icons';
import type { ServiceLink } from '../site';

export interface SectionCopy {
  label?: string;
  heading: string;
  description?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon?: IconName;
  relatedService?: {
    before: string;
    service: ServiceLink;
    after: string;
  };
}

export interface ServiceCallout {
  heading: string;
  description: string;
  action: string;
}

export interface FAQItem {
  question: string;
  answer: readonly string[];
  answerLink?: { text: string; href: string };
}

export interface DemoVideo {
  src: string;
  poster?: string;
  portrait?: boolean;
  // ISO 8601 date of first public release, verified independently of export and commit dates.
  uploadDate?: string;
  duration?: string;
  schemaNote?: string;
  captions?: {
    src: string;
    language: string;
    label: string;
  };
}

export interface ServiceDemo {
  title: string;
  description: string;
  features: readonly string[];
  supportingText?: string;
  disclaimer?: string;
  transcript?: readonly string[];
  video?: DemoVideo;
}

export interface ServicePageData {
  name: string;
  serviceType: string;
  path: `/services/${string}/`;
  seo: { title: string; description: string };
  hero: {
    label: string;
    heading: string;
    description: readonly string[];
    trust: readonly string[];
    secondaryAction?: 'demo' | 'capabilities';
  };
  benefits: SectionCopy & { items: readonly ServiceItem[]; columns?: 2 | 3 };
  capabilities: SectionCopy & { items: readonly ServiceItem[]; callout?: ServiceCallout };
  useCases?: SectionCopy & { items: readonly ServiceItem[] };
  process?: SectionCopy & { items: readonly ServiceItem[] };
  security?: SectionCopy & { items: readonly string[] };
  integrations?: SectionCopy & {
    items: readonly { title: string; icon: IconName }[];
    note: string;
  };
  demos?: SectionCopy & { items: readonly ServiceDemo[]; callout?: ServiceCallout };
  industries?: SectionCopy & { items: readonly ServiceItem[]; callout: ServiceCallout };
  faq: SectionCopy & { items: readonly FAQItem[] };
  final: SectionCopy & { description: string; trust: readonly string[]; closing: string };
}
