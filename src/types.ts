export interface ServiceItem {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  duration_minutes: number;
  image_url: string;
  is_featured: number;
  is_active: number;
  sort_order: number;
}

export interface WorkingHour {
  day_of_week: number;
  day_name: string;
  is_open: number;
  open_time: string;
  close_time: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
  description: string;
  is_sample: number;
  created_at: string;
}

export interface GoogleReview {
  id: number;
  author_name: string;
  rating: number;
  review_text: string;
  review_date: string;
  is_visible: number;
}

export interface AppointmentItem {
  id: number;
  service_id: number;
  service_name: string;
  appointment_date: string;
  appointment_time: string;
  customer_name: string;
  customer_phone: string;
  notes: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
}

export interface TimeSlot {
  time: string;
  bookedCount: number;
  remaining: number;
  available: boolean;
}

export interface AvailabilityResponse {
  date: string;
  isOpen: boolean;
  dayName: string;
  openTime?: string;
  closeTime?: string;
  capacity?: number;
  slots: TimeSlot[];
}

export interface BootstrapData {
  services: ServiceItem[];
  workingHours: WorkingHour[];
  gallery: GalleryItem[];
  reviews: GoogleReview[];
  settings: Record<string, string>;
}
