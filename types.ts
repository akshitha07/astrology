
export type ViewState = 'HOME' | 'BOOKING' | 'PAYMENT' | 'SUCCESS' | 'JOURNAL' | 'KUNDLI';

export interface BookingDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: string;
}
