import { Shield, Award, Users, Clock } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: Shield,
      title: 'Sécurité Temporelle',
      description: 'Protocoles de sécurité certifiés pour garantir votre retour dans votre époque d\'origine.',
    },
    {
      icon: Award,
      title: '15 Ans d\'Expérience',
      description: 'Leader mondial des voyages temporels avec plus de 50,000 voyageurs satisfaits.',
    },
    {
      icon: Users,
      title: 'Guides Experts',
      description: 'Des historiens et archéologues qualifiés vous accompagnent à chaque époque.',
    },
    {
      icon: Clock,
      title: 'Flexibilité Totale',
      description: 'Voyagez à votre rythme avec nos forfaits personnalisables et adaptables.',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pourquoi Choisir TimeTravel Agency ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nous sommes la première agence certifiée par l'Autorité Internationale du Voyage Temporel.
            Votre sécurité et votre satisfaction sont nos priorités absolues.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1 transition-transform"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt pour l'Aventure de Votre Vie ?
          </h3>
          <p className="text-xl mb-6 opacity-90">
            Rejoignez des milliers de voyageurs qui ont déjà exploré l'histoire avec nous.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 text-lg">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg">
              <div className="font-bold text-2xl">50,000+</div>
              <div className="text-sm opacity-90">Voyageurs</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg">
              <div className="font-bold text-2xl">127</div>
              <div className="text-sm opacity-90">Destinations</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg">
              <div className="font-bold text-2xl">4.9/5</div>
              <div className="text-sm opacity-90">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
