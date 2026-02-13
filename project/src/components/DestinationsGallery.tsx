import { useEffect, useState } from 'react';
import { Calendar, Clock, Euro, MapPin, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Destination } from '../types';

interface DestinationsGalleryProps {
  onBookDestination: (destination: Destination) => void;
}

export default function DestinationsGallery({ onBookDestination }: DestinationsGalleryProps) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  useEffect(() => {
    fetchDestinations();
  }, []);

  async function fetchDestinations() {
    try {
      const { data, error } = await supabase
        .from('destinations')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;
      setDestinations(data || []);
    } catch (error) {
      console.error('Error fetching destinations:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nos Destinations Temporelles
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choisissez votre époque et préparez-vous à vivre une expérience inoubliable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="group relative bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedDestination(destination)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image_url}
                  alt={destination.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                  <Euro className="w-4 h-4" />
                  <span>{destination.price}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-2 text-cyan-400 text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="uppercase tracking-wide">{destination.era}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {destination.title}
                </h3>

                <p className="text-gray-400 mb-4 line-clamp-2">
                  {destination.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{destination.duration_days} jours</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-gray-400">4.9/5</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookDestination(destination);
                  }}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                >
                  Réserver Maintenant
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedDestination && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedDestination(null)}
        >
          <div
            className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-96">
              <img
                src={selectedDestination.image_url}
                alt={selectedDestination.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent" />
              <button
                onClick={() => setSelectedDestination(null)}
                className="absolute top-4 right-4 bg-gray-900/80 text-white w-10 h-10 rounded-full hover:bg-gray-900 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-center space-x-2 text-cyan-400 text-sm mb-3">
                <MapPin className="w-4 h-4" />
                <span className="uppercase tracking-wide">{selectedDestination.era}</span>
              </div>

              <h2 className="text-4xl font-bold text-white mb-4">
                {selectedDestination.title}
              </h2>

              <p className="text-gray-300 text-lg mb-6">
                {selectedDestination.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <Calendar className="w-5 h-5" />
                    <span className="text-sm">Durée</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {selectedDestination.duration_days} jours
                  </div>
                </div>
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <Euro className="w-5 h-5" />
                    <span className="text-sm">Prix</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {selectedDestination.price}€
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-3">Points Forts</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedDestination.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start space-x-2 text-gray-300">
                      <Star className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setSelectedDestination(null);
                  onBookDestination(selectedDestination);
                }}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Réserver Cette Destination
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
