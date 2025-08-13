'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ticketTypes = [
  {
    id: '3day-pass',
    name: 'Teljes fesztivál bérlet',
    price: 39990,
    originalPrice: 49990,
    description: 'Élvezd 3 napon keresztül az Everland fesztivált',
    features: [
      'Korlátlan belépés mind a 3 napra',
      'Exkluzív fesztivál karszalag',
    ],
    popular: true,
  },
  {
    id: 'vip-pass',
    name: 'VIP Bérlet',
    price: 59990,
    originalPrice: 69990,
    description: 'Prémium élmény a fesztivál minden napján.',
    features: [
      'Elkülönített VIP skybox',
      'Privát mosdók',
      'Dedikált VIP beléptetés',
    ],
    popular: true,
  },
  {
    id: '12k-pass',
    name: 'Városkártya Bérlet',
    price: 33990,
    description: '12. kerületi városkártyával érvényes!',
    features: [
      'Korlátlan belépés mind a 3 napra',
      'Beléptetéskor a városkártya megléte ellenőrzésre kerül!',
      'Exkluzív fesztivál karszalag',
    ],
    popular: false,
  },
  {
    id: '1day-friday',
    name: 'Pénteki napijegy',
    price: 17990,
    description: 'Belépés péntekre, minden színpadra.',
    features: [
      'Carson Coma',
      'Beton.Hofi',
      'Krúbi',
      'És még sokan mások...',
    ],
  },
  {
    id: '1day-saturday',
    name: 'Szombati napijegy',
    price: 19990,
    description: 'Belépés szombatra, minden színpadra.',
    features: [
      'Pogány Induló',
      'Pitbull',
      'És még sokan mások...',
    ],
  },
  {
    id: '1day-sunday',
    name: 'Vasárnapi napijegy',
    price: 19900,
    description: 'Belépés vasárnapra, minden színpadra.',
    features: [
      'Bohemian betyars',
      'DESH',
      'Yungblud',
      'És még sokan mások...',
    ],
  },
  {
    id: 'camping-pass',
    name: 'Kemping Bérlet',
    price: 9990,
    description: 'Költözz be a fesztiválra!',
    features: [
      'Elkülönített kemping',
      'Privát mosdók',
    ],
    popular: false,
  },
];

export default function TicketsPage() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handlePurchase = (ticketId: string) => {
    setSelectedTicket(ticketId);
    setIsModalOpen(true);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('hu-HU', {
      style: 'currency',
      currency: 'HUF',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: headerInView ? 1 : 0, y: headerInView ? 0 : 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">Jegyek</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Válaszd ki a számodra legmegfelelőbb jegyet, és éld át a nyár legnagyobb zenei élményét!
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {ticketTypes.map((ticket) => (
            <motion.div
              key={ticket.id}
              variants={item}
              className={`relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden border-2 ${
                ticket.popular 
                  ? 'border-purple-500 transform scale-105 z-10 shadow-2xl shadow-purple-500/20' 
                  : 'border-gray-800 hover:border-purple-500/50 transition-all duration-300'
              }`}
            >
              {ticket.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  LEGNÉPSZERŰBB
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{ticket.name}</h3>
                <p className="text-gray-400 mb-6">{ticket.description}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold">
                    {formatPrice(ticket.price)}
                  </span>
                  {ticket.originalPrice && (
                    <span className="ml-2 text-gray-400 line-through">
                      {formatPrice(ticket.originalPrice)}
                    </span>
                  )}
                  <span className="block text-sm text-gray-400 mt-1">
                    + 590 Ft (jegykezelési díj)
                  </span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {ticket.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  onClick={() => handlePurchase(ticket.id)}
                  className={`w-full py-3 px-6 rounded-lg font-bold transition-colors ${
                    ticket.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
                      : 'bg-gray-800 hover:bg-gray-700 text-white'
                  }`}
                >
                  Vásárlás most
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-6">Gyakran ismételt kérdések</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: 'Hogyan működik az online jegyvásárlás?',
                answer: 'Az online jegyvásárlás egyszerű és biztonságos. Válaszd ki a kívánt jegyet, add meg a szükséges adatokat, majd fizess online bankkártyával. A jegyedet azonnal megkapod e-mailben, amit a fesztiválon bemutatva felveheted a karszalagodat.'
              },
              {
                question: 'Mikor és hol vehetem át a karszalagomat?',
                answer: 'A karszalagodat a fesztivál bejáratánál veheted át a jegyed és személyi igazolványod bemutatásával. Javasoljuk, hogy érkezz időben, hogy elkerüld a sorokat.'
              },
              {
                question: 'Lehetőség van jegyvisszavásárlásra?',
                answer: 'Sajnos a jegyek visszavásárlására nincs lehetőség. Jegyeidet viszont továbbadhatod másoknak, ha te nem tudsz eljönni.'
              },
            ].map((faq, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-6 text-left">
                <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Jegyvásárlás</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Jegytípus</label>
                  <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                    {ticketTypes.map((ticket) => (
                      <option key={ticket.id} value={ticket.id}>
                        {ticket.name} - {formatPrice(ticket.price)}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mennyiség</label>
                  <div className="flex items-center">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="bg-gray-800 hover:bg-gray-700 text-white w-10 h-10 rounded-l-lg flex items-center justify-center"
                    >
                      -
                    </button>
                    <div className="bg-gray-800 text-white w-16 h-10 flex items-center justify-center">
                      {quantity}
                    </div>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="bg-gray-800 hover:bg-gray-700 text-white w-10 h-10 rounded-r-lg flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-800">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Összesen:</span>
                    <span className="font-bold text-xl">
                      {(() => {
                        const ticket = ticketTypes.find(t => t.id === selectedTicket);
                        return ticket ? formatPrice(ticket.price * quantity) : '0 Ft';
                      })()}
                    </span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-bold hover:opacity-90 transition-opacity">
                    Tovább a fizetéshez
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
