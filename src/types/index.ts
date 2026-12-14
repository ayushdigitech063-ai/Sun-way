export interface ImageAsset {
  url: string;
  publicId?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: ImageAsset;
  isActive: boolean;
  displayOrder: number;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  category?: Category | string;
  shortDescription: string;
  detailedDescription: string;
  image: ImageAsset;
  bannerImage?: ImageAsset;
  priceRange?: string;
  duration?: string;
  benefits: string[];
  features: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string;
  };
  isActive: boolean;
  isFeatured: boolean;
  displayOrder: number;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';

export interface Booking {
  _id: string;
  bookingReference: string;
  customerName: string;
  mobileNumber: string;
  emailAddress: string;
  service: Service | string;
  serviceName: string;
  fullAddress: string;
  city: string;
  preferredDate: string;
  preferredTime: string;
  additionalInstructions?: string;
  status: BookingStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface Review {
  _id: string;
  customerName: string;
  rating: number;
  description: string;
  serviceName?: string;
  customerPhoto?: ImageAsset;
  isApproved: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface Inquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'New' | 'In Progress' | 'Resolved';
  adminNotes?: string;
  createdAt: string;
}

export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  totalBookings: number;
  createdAt: string;
}

export interface MediaItem {
  _id: string;
  title: string;
  url: string;
  publicId: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  folder?: string;
  createdAt: string;
}

export interface SiteSettings {
  websiteName: string;
  logo: ImageAsset;
  phone: string;
  email: string;
  address: string;
  whatsappNumber: string;
  businessHours: string;
  footerDescription: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
  googleMapsEmbedUrl?: string;
  seo: {
    siteTitle: string;
    metaDescription: string;
    keywords: string;
  };
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'editor';
  avatar?: ImageAsset;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
