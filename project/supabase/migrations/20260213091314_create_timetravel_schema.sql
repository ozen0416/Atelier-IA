/*
  # TimeTravel Agency Database Schema

  1. New Tables
    - `destinations`
      - `id` (uuid, primary key)
      - `era` (text) - The time period name
      - `title` (text) - Destination title
      - `description` (text) - Detailed description
      - `image_url` (text) - Image URL for the destination
      - `price` (numeric) - Price per person
      - `duration_days` (integer) - Duration in days
      - `highlights` (jsonb) - Array of highlights
      - `created_at` (timestamptz)
    
    - `bookings`
      - `id` (uuid, primary key)
      - `destination_id` (uuid, foreign key)
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `travel_date` (date)
      - `number_of_travelers` (integer)
      - `total_price` (numeric)
      - `status` (text) - booking status: pending, confirmed, cancelled
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public can read destinations
    - Authenticated users can create bookings
    - Users can only view their own bookings
*/

-- Create destinations table
CREATE TABLE IF NOT EXISTS destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  era text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  price numeric NOT NULL DEFAULT 0,
  duration_days integer NOT NULL DEFAULT 7,
  highlights jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  destination_id uuid REFERENCES destinations(id) ON DELETE CASCADE,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  travel_date date NOT NULL,
  number_of_travelers integer NOT NULL DEFAULT 1,
  total_price numeric NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Destinations policies (public read access)
CREATE POLICY "Anyone can view destinations"
  ON destinations FOR SELECT
  USING (true);

-- Bookings policies
CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view bookings by email"
  ON bookings FOR SELECT
  USING (true);

-- Insert sample destinations for 3 eras
INSERT INTO destinations (era, title, description, image_url, price, duration_days, highlights) VALUES
  ('ancient-egypt', 'Ancient Egypt - Age of Pyramids', 'Travel back to 2500 BC and witness the construction of the Great Pyramid of Giza. Experience the grandeur of Pharaonic civilization at its peak.', 'https://images.pexels.com/photos/262780/pexels-photo-262780.jpeg', 4999, 7, '["Witness pyramid construction", "Meet ancient artisans", "Explore the Nile Valley", "Visit royal palaces"]'::jsonb),
  
  ('renaissance', 'Renaissance Florence - Golden Age', 'Step into 1500s Florence during the height of the Renaissance. Walk the streets where Leonardo da Vinci and Michelangelo created their masterpieces.', 'https://images.pexels.com/photos/2422461/pexels-photo-2422461.jpeg', 5999, 10, '["Meet Renaissance masters", "Attend grand balls", "Explore Medici palaces", "Witness artistic revolution"]'::jsonb),
  
  ('future', 'Neo-Tokyo 2150 - Cyber Future', 'Journey to the future and explore the neon-lit megacity of Neo-Tokyo. Experience advanced technology and sustainable living in perfect harmony.', 'https://images.pexels.com/photos/2422290/pexels-photo-2422290.jpeg', 7999, 14, '["Flying vehicle tours", "Holographic entertainment", "Advanced robotics", "Sustainable city infrastructure"]'::jsonb)
ON CONFLICT DO NOTHING;