export interface Destination {
  id: string;
  era: string;
  title: string;
  description: string;
  image_url: string;
  price: number;
  duration_days: number;
  highlights: string[];
  created_at: string;
}

export interface Booking {
  id?: string;
  destination_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  travel_date: string;
  number_of_travelers: number;
  total_price: number;
  status?: string;
  created_at?: string;
}
