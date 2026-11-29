export interface Treatment {
  id: string;
  name: string;
  category: 'oral-surgery' | 'general' | 'aesthetics' | 'orthodontics' | string;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  indications: string[];
  duration?: string;
  recoveryNote?: string;
}

export interface GallerySubImage {
  url: string;
  label: string;
  caption?: string;
}

export interface GallerySlide {
  id: string;
  title: string;
  description?: string;
  compositeUrl?: string;
  images: GallerySubImage[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'suites' | 'procedures' | 'diagnostics' | 'sterilization' | 'credentials' | 'clinical' | string;
  categoryLabel: string;
  imageUrl: string;
  description: string;
  isCarousel?: boolean;
  isBeforeAfter?: boolean;
  slides?: GallerySlide[];
}

export interface AppointmentEnquiry {
  name: string;
  phone: string;
  email?: string;
  preferredDate: string;
  preferredTime: string;
  treatment: string;
  message?: string;
}

export interface CredentialItem {
  title: string;
  subtitle: string;
  year?: string;
  details?: string;
  iconName: string;
}

export interface PatientReview {
  id: string;
  name: string;
  role: string;
  category: 'implants' | 'surgery' | 'restorative' | 'gentle-care' | string;
  categoryLabel: string;
  quote: string;
  rating?: number;
  highlight?: string;
}
