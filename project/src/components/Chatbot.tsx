import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour! Je suis votre assistant voyage temporel. Comment puis-je vous aider aujourd\'hui?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('prix') || lowerMessage.includes('coût') || lowerMessage.includes('tarif')) {
      return 'Nos tarifs varient selon la destination : Ancient Egypt (4,999€), Renaissance Florence (5,999€), et Neo-Tokyo 2150 (7,999€). Tous nos forfaits incluent le transport temporel, l\'hébergement, et l\'accompagnement par des guides experts.';
    }

    if (lowerMessage.includes('sécurité') || lowerMessage.includes('sûr') || lowerMessage.includes('danger')) {
      return 'La sécurité est notre priorité absolue. Tous nos voyages sont certifiés par l\'Autorité Internationale du Voyage Temporel. Nous utilisons des protocoles de sécurité avancés et chaque voyageur est équipé d\'un dispositif de retour d\'urgence.';
    }

    if (lowerMessage.includes('durée') || lowerMessage.includes('combien de temps') || lowerMessage.includes('jours')) {
      return 'La durée varie selon la destination : Egypt (7 jours), Florence (10 jours), et Neo-Tokyo (14 jours). Ces durées sont optimales pour profiter pleinement de chaque époque sans perturbation temporelle.';
    }

    if (lowerMessage.includes('réserver') || lowerMessage.includes('réservation') || lowerMessage.includes('booking')) {
      return 'Pour réserver, cliquez sur "Réserver" dans le menu ou sur l\'une de nos destinations. Vous pourrez choisir votre date de départ et le nombre de voyageurs. Nous confirmons généralement les réservations sous 24h.';
    }

    if (lowerMessage.includes('egypt') || lowerMessage.includes('egypte') || lowerMessage.includes('pyramide')) {
      return 'Notre voyage en Égypte Ancienne vous emmène en 2500 av. J.-C. durant la construction des pyramides. Vous rencontrerez des artisans, découvrirez la vie quotidienne, et naviguerez sur le Nil. Prix : 4,999€ pour 7 jours.';
    }

    if (lowerMessage.includes('florence') || lowerMessage.includes('renaissance') || lowerMessage.includes('italie')) {
      return 'Notre destination Renaissance à Florence vous plonge dans les années 1500, l\'âge d\'or de l\'art italien. Vous pourriez croiser Léonard de Vinci et Michel-Ange! Prix : 5,999€ pour 10 jours.';
    }

    if (lowerMessage.includes('tokyo') || lowerMessage.includes('futur') || lowerMessage.includes('2150')) {
      return 'Neo-Tokyo 2150 est notre destination futuriste. Découvrez les véhicules volants, l\'architecture durable, et les technologies révolutionnaires. Prix : 7,999€ pour 14 jours.';
    }

    if (lowerMessage.includes('guide') || lowerMessage.includes('accompagnement')) {
      return 'Tous nos voyages incluent des guides experts - historiens et archéologues certifiés qui parlent les langues de l\'époque. Ils assurent votre sécurité et enrichissent votre expérience.';
    }

    if (lowerMessage.includes('groupe') || lowerMessage.includes('famille') || lowerMessage.includes('nombre')) {
      return 'Nous acceptons les réservations individuelles et de groupe. Les familles sont les bienvenues! Pour les groupes de plus de 10 personnes, contactez-nous pour des tarifs préférentiels.';
    }

    if (lowerMessage.includes('annulation') || lowerMessage.includes('remboursement')) {
      return 'Annulation gratuite jusqu\'à 30 jours avant le départ. Entre 30 et 15 jours : remboursement à 50%. Moins de 15 jours : frais d\'annulation de 100%. Nous recommandons une assurance voyage.';
    }

    if (lowerMessage.includes('contact') || lowerMessage.includes('téléphone') || lowerMessage.includes('email')) {
      return 'Vous pouvez nous contacter par email à contact@timetravel.agency ou par téléphone au +33 1 23 45 67 89 (Lun-Ven 9h-18h, Sam 10h-16h).';
    }

    if (lowerMessage.includes('bonjour') || lowerMessage.includes('salut') || lowerMessage.includes('hello')) {
      return 'Bonjour! Ravi de vous aider. Posez-moi vos questions sur nos destinations temporelles, les tarifs, la sécurité, ou les réservations.';
    }

    if (lowerMessage.includes('merci')) {
      return 'Je vous en prie! N\'hésitez pas si vous avez d\'autres questions. Bon voyage temporel! 🕐';
    }

    return 'Je peux vous renseigner sur nos destinations (Égypte Ancienne, Renaissance Florence, Neo-Tokyo 2150), les tarifs, la sécurité, les réservations, et plus encore. Que souhaitez-vous savoir?';
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(input),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const quickQuestions = [
    'Quels sont les prix?',
    'Est-ce sécurisé?',
    'Parlez-moi de l\'Égypte',
    'Comment réserver?',
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Assistant Voyage Temporel
          </h2>
          <p className="text-xl text-gray-600">
            Posez-moi toutes vos questions sur nos destinations et services
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-3 ${
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.sender === 'bot'
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-500'
                      : 'bg-gray-200'
                  }`}
                >
                  {message.sender === 'bot' ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                <div
                  className={`max-w-[70%] rounded-2xl p-4 ${
                    message.sender === 'bot'
                      ? 'bg-gray-100 text-gray-900'
                      : 'bg-gradient-to-br from-cyan-500 to-blue-500 text-white'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <span
                    className={`text-xs mt-2 block ${
                      message.sender === 'bot' ? 'text-gray-500' : 'text-white/70'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-gray-100 rounded-2xl p-4">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-gray-200 p-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="text-sm px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>

            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Posez votre question..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-3 rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
