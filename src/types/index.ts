export type ServiceIconKey =
  | 'droplets'
  | 'users'
  | 'layers'
  | 'waves'
  | 'activity'
  | 'building';

export type ValueIconKey = 'shield' | 'file' | 'badge' | 'globe';

export type ServiceTheme = 'blue' | 'green';

export type ServiceLayout = 'wide-7' | 'wide-5' | 'third' | 'featured-7';

export interface ServiceItem {
  id: string;
  number: string;
  badge: string;
  title: string;
  formValue: string;
  description: string;
  tags: string[];
  ctaLabel: string;
  icon: ServiceIconKey;
  theme: ServiceTheme;
  layout: ServiceLayout;
  image?: {
    src: string;
    alt: string;
  };
}

export type ProjectCategory = 'road' | 'agriculture';
export type ProjectFilter = 'all' | ProjectCategory;

export interface ProjectItem {
  id: string;
  title: string;
  detail: string;
  location: string;
  clientLabel: string;
  client: string;
  category: ProjectCategory;
  categoryLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ValueItem {
  icon: ValueIconKey;
  title: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
  position: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
