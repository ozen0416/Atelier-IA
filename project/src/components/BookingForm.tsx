import { useState, useEffect } from 'react';
import { Calendar, Users, Mail, Phone, User, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Destination } from '../types';

interface BookingFormProps {
  preselectedDestination?: Destination | null;
}

export default function BookingForm({ preselectedDestination }: BookingFormProps) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    destination_id: preselectedDestination?.id || '',
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    travel_date: '',
    number_of_travelers: 1,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchDestinations();
  }, []);

  useEffect(() => {
    if (preselectedDestination) {
      setFormData((prev) => ({
        ...prev,
        destination_id: preselectedDestination.id,
      }));
    }
  }, [preselectedDestination]);

  async function fetchDestinations() {
    const { data } = await supabase
      .from('destinations')
      .select('*')
      .order('created_at', { ascending: true });
    setDestinations(data || []);
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.destination_id) {
      newErrors.destination_id = 'Veuillez sélectionner une destination';
    }
    if (!formData.customer_name.trim()) {
      newErrors.customer_name = 'Le nom est requis';
    }
    if (!formData.customer_email.trim()) {
      newErrors.customer_email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customer_email)) {
      newErrors.customer_email = 'Email invalide';
    }
    if (!formData.travel_date) {
      newErrors.travel_date = 'La date de voyage est requise';
    } else {
      const selectedDate = new Date(formData.travel_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.travel_date = 'La date doit être dans le futur';
      }
    }
    if (formData.number_of_travelers < 1) {
      newErrors.number_of_travelers = 'Minimum 1 voyageur';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const selectedDestination = destinations.find((d) => d.id === formData.destination_id);
      const total_price = selectedDestination
        ? selectedDestination.price * formData.number_of_travelers
        : 0;

      const { error } = await supabase.from('bookings').insert({
        destination_id: formData.destination_id,
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone || null,
        travel_date: formData.travel_date,
        number_of_travelers: formData.number_of_travelers,
        total_price,
        status: 'pending',
      });

      if (error) throw error;

      setSuccess(true);
      setFormData({
        destination_id: '',
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        travel_date: '',
        number_of_travelers: 1,
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Erreur lors de la réservation. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const selectedDestination = destinations.find((d) => d.id === formData.destination_id);
  const totalPrice = selectedDestination
    ? selectedDestination.price * formData.number_of_travelers
    : 0;

  if (success) {
    return (
      <section className="py-20 bg-gray-900">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-gray-800 rounded-2xl p-12">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">
              Réservation Confirmée!
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Merci pour votre réservation. Vous recevrez un email de confirmation sous peu.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Nouvelle Réservation
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Réservez Votre Voyage Temporel
          </h2>
          <p className="text-xl text-gray-400">
            Remplissez le formulaire ci-dessous pour réserver votre aventure
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-2xl p-8 space-y-6">
          <div>
            <label className="block text-white font-semibold mb-2">
              Destination *
            </label>
            <select
              value={formData.destination_id}
              onChange={(e) =>
                setFormData({ ...formData, destination_id: e.target.value })
              }
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
            >
              <option value="">Sélectionnez une destination</option>
              {destinations.map((dest) => (
                <option key={dest.id} value={dest.id}>
                  {dest.title} - {dest.price}€ ({dest.duration_days} jours)
                </option>
              ))}
            </select>
            {errors.destination_id && (
              <p className="text-red-400 text-sm mt-1">{errors.destination_id}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Nom complet *</span>
                </div>
              </label>
              <input
                type="text"
                value={formData.customer_name}
                onChange={(e) =>
                  setFormData({ ...formData, customer_name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                placeholder="Jean Dupont"
              />
              {errors.customer_name && (
                <p className="text-red-400 text-sm mt-1">{errors.customer_name}</p>
              )}
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Email *</span>
                </div>
              </label>
              <input
                type="email"
                value={formData.customer_email}
                onChange={(e) =>
                  setFormData({ ...formData, customer_email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                placeholder="jean.dupont@email.com"
              />
              {errors.customer_email && (
                <p className="text-red-400 text-sm mt-1">{errors.customer_email}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>Téléphone</span>
                </div>
              </label>
              <input
                type="tel"
                value={formData.customer_phone}
                onChange={(e) =>
                  setFormData({ ...formData, customer_phone: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
                placeholder="+33 6 12 34 56 78"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Date de départ *</span>
                </div>
              </label>
              <input
                type="date"
                value={formData.travel_date}
                onChange={(e) =>
                  setFormData({ ...formData, travel_date: e.target.value })
                }
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
              />
              {errors.travel_date && (
                <p className="text-red-400 text-sm mt-1">{errors.travel_date}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Nombre de voyageurs *</span>
              </div>
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={formData.number_of_travelers}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  number_of_travelers: parseInt(e.target.value) || 1,
                })
              }
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
            />
            {errors.number_of_travelers && (
              <p className="text-red-400 text-sm mt-1">{errors.number_of_travelers}</p>
            )}
          </div>

          {selectedDestination && (
            <div className="bg-gray-700/50 rounded-lg p-6">
              <h3 className="text-white font-semibold mb-4">Récapitulatif</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Destination:</span>
                  <span className="font-semibold">{selectedDestination.title}</span>
                </div>
                <div className="flex justify-between">
                  <span>Prix par personne:</span>
                  <span>{selectedDestination.price}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Nombre de voyageurs:</span>
                  <span>{formData.number_of_travelers}</span>
                </div>
                <div className="flex justify-between">
                  <span>Durée:</span>
                  <span>{selectedDestination.duration_days} jours</span>
                </div>
                <div className="border-t border-gray-600 pt-2 mt-2 flex justify-between text-xl font-bold text-white">
                  <span>Prix Total:</span>
                  <span className="text-cyan-400">{totalPrice}€</span>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Traitement...' : 'Confirmer la Réservation'}
          </button>

          <p className="text-gray-400 text-sm text-center">
            * Champs obligatoires. Vous recevrez un email de confirmation après validation.
          </p>
        </form>
      </div>
    </section>
  );
}
