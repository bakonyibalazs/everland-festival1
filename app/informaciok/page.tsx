'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const faqs = [
  {
    question: 'Mikor és hol lesz a fesztivál?',
    answer: 'Az Everland Fesztivál 2026. július 24-26. között kerül megrendezésre.'
  },
  {
    question: 'Hogyan jutok el a helyszínre?',
    answer: 'A fesztivál könnyen megközelíthető mind közúton, mind tömegközlekedéssel. A legközelebbi parkoló a helyszíntől 5 perces sétára található. Ingyenes parkolási lehetőség biztosított a jegyvásárlók számára.'
  },
  {
    question: 'Mik a belépés feltételei?',
    answer: 'A belépéshez érvényes jegy és személyi igazolvány szükséges. 18 év alattiak csak törvényes képviselő kíséretében léphetnek be. A belépéskor kötelező az illetékes hatósági személyi igazolvány bemutatása.'
  },
  {
    question: 'Mit vihetek magammal?',
    answer: 'Szükséges: személyi igazolvány, jegy, bankkártya. Tilos: szúró-vágó eszközök, saját ital és étel (kivéve speciális diétás megfontolások esetén).'
  },
  {
    question: 'Van-e készpénzmentes fizetés?',
    answer: 'A fesztivál területe teljesen készpénzmentes! Ajánljuk, hogy a fesztiválra bankkártyát hozz magaddal!'
  },
  {
    question: 'Mi a helyzet a kiskorúakkal?',
    answer: 'A fesztivál területére 18 éves kor alatt kizárólag felnőtt kiséretében lehetséges a belépés.'
  }
];

export default function InfoPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">Információk</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Minden, amit tudnod kell az idei Everland Fesztiválról
          </p>
        </motion.div>

        {/* Location Section */}
        <section className="max-w-6xl mx-auto mb-24">
          <h2 className="text-3xl font-bold mb-8 text-center">Helyszín & Megközelítés</h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <div className="bg-gray-900 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Cím
                </h3>
                <p className="text-gray-300">
                  TBA<br />
                  Hamarosan bejelentjük<br />
                  Magyarország
                </p>
              </div>

              <div className="bg-gray-900 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Kapunyitás
                </h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex justify-between">
                    <span>Július 24. (Péntek)</span>
                    <span>14:00</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-900 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                  Megközelítés
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-white mb-1">Autóval</h4>
                    <p className="text-gray-400 text-sm">
                      - Ingyenes parkoló a helyszínen.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Tömegközlekedéssel</h4>
                    <p className="text-gray-400 text-sm">
                      -
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Repülővel</h4>
                    <p className="text-gray-400 text-sm">
                      -
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-full min-h-[500px] bg-gray-800 rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2719.123456789012!2d17.12345678901234!3d46.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4769a123456789ab%3A0x1234567890abcdef!2sZam%C3%A1rdi%20Strandf%C3%BCrd%C5%91!5e0!3m2!1shu!2shu!4v1234567890123!5m2!1shu!2shu"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[500px] w-full"
              />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto mb-24">
          <h2 className="text-3xl font-bold mb-8 text-center">Gyakran Ismételt Kérdések</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-gray-900 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-800 transition-colors"
                >
                  <span className="font-medium text-lg">{faq.question}</span>
                  <svg
                    className={`w-6 h-6 transform transition-transform ${activeFaq === index ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: activeFaq === index ? 'auto' : 0,
                    opacity: activeFaq === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 text-gray-300">
                    {faq.answer}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </section>

        {/* Accommodation Section */}
        <section className="max-w-6xl mx-auto mb-24">
          <h2 className="text-3xl font-bold mb-8 text-center">Szálláslehetőségek</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Camping Option */}
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl overflow-hidden border border-purple-500/30">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <svg className="w-8 h-8 text-purple-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <h3 className="text-xl font-bold">Fesztivál Kemping</h3>
                </div>
                <p className="text-gray-300 mb-4">
                  Hivatalos kemping a fesztivál területén, közvetlenül a fellépők közelében. A kemping 24 órás felügyelet mellett működik.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Közvetlenül a helyszínen</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Zuhanyok és mosdók</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Biztonságos tárolás</span>
                  </li>
                </ul>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">9.990 Ft / Fő</span>
                  <a 
                    href="#" 
                    className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('A kemping foglalási rendszer hamarosan elérhető lesz!');
                    }}
                  >
                    Foglalás
                  </a>
                </div>
              </div>
            </div>

            {/* Hotel Option */}
            <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
              <div className="h-40 bg-gradient-to-r from-blue-900 to-purple-900 flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4">Hotel Aquaworld</h3>
                <p className="text-gray-400 text-sm mb-4">
                  4 csillagos szálloda 30 percre a fesztivál helyszínétől. Ingyenes parkoló és reggeli.
                </p>
                <div className="flex items-center text-yellow-400 mb-4">
                  {[...Array(4)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">24.900 Ft/éj</span>
                  <a 
                    href="https://www.booking.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gray-800 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Foglalás
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gray-900 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Fontos tudnivalók
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                <span>A fesztivál kemping foglalása nem tartalmazza a belépőjegyet a fesztiválra.</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                <span>Javasoljuk, hogy minél előbb foglalj szállást, mivel a fesztivál idején gyorsan elkelnek a szobák.</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                <span>A fent feltüntetett árak tájékoztató jellegűek, a végleges árak a szálláshelyek honlapján találhatók.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* House Rules Section */}
        <section className="max-w-4xl mx-auto mb-24">
          <h2 className="text-3xl font-bold mb-8 text-center">Házirend & Szabályok</h2>
          
          <div className="space-y-6">
            {/* General Rules */}
            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Általános szabályok
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-red-500 font-bold mr-2">•</span>
                  <span>A belépés kizárólag érvényes jegy és személyi igazolvány birtokában lehetséges.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 font-bold mr-2">•</span>
                  <span>18 év alatti látogatók csak felnőtt kíséretében léphetnek be.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 font-bold mr-2"></span>
                  <span>A szervező fenntartja a jogot, hogy a biztonsági személyzet utasítására a belépést megtagadja, vagy a területről eltávolítson bárkit, aki nem tartja be a házirendet.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 font-bold mr-2">•</span>
                  <span>A belépéssel a látogató elfogadja a rendezvényen készített fényképek és felvételek felhasználását a rendezvény hivatalos marketing anyagaiban.</span>
                </li>
              </ul>
            </div>

            {/* Prohibited Items */}
            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Tiltott tárgyak
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-white mb-2">Szigorúan tilos bevinni:</h4>
                  <ul className="space-y-2 text-gray-300">
                    {[
                      'Fegyverek, éles és vágóeszközök',
                      'Gyújtószerek, petárdák, pirotechnikai eszközök',
                      'Üveges és fémtartályok',
                      'Saját ital és étel (kivéve speciális diétás étrend esetén)',
                      'Drogok és illegális szerek',
                      'Lézeres mutatók',
                      'Nagyobb méretű táskák (nagyobb, mint A4-es méret)',
                      'Önvédelmi szerek, gázspray'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-yellow-500 mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Engedélyezett:</h4>
                  <ul className="space-y-2 text-gray-300">
                    {[
                      'Kis méretű hátizsák vagy táska (max. A4-es méret)',
                      'Üres műanyag palack',
                      'Fényképezőgép (professzionális felszerelés engedélyhez kötött)',
                      'Táplálék a kisgyermekek számára',
                      'Víztisztító készülék (üresen)',
                      'Napernyő és napvédő krém',
                      'Kis mennyiségű készpénz és bankkártya',
                      'Mobiltelefon és töltő'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Safety & Security */}
            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Biztonság & Egészségügy
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-white mb-2">Elsősegély</h4>
                  <p className="text-gray-300 mb-4">
                    A helyszínen orvosi segítség áll rendelkezésre. Kérjük, keresse a legközelebbi biztonsági őrt vagy a segítségkérő pontot, ha segítségre van szüksége.
                  </p>
                  <div className="bg-blue-900/30 p-4 rounded-lg">
                    <p className="text-blue-300 font-medium">Információs számok:</p>
                    <ul className="mt-2 space-y-1">
                      <li className="flex items-center">
                        <span className="w-24 text-gray-400">Orvosi segítség:</span>
                        <span className="font-mono">telefonszám</span>
                      </li>
                      <li className="flex items-center">
                        <span className="w-24 text-gray-400">Biztonsági szolgálat:</span>
                        <span className="font-mono">telefonszám</span>
                      </li>
                      <li className="flex items-center">
                        <span className="w-24 text-gray-400">Zajvédelmi zöldvonal:</span>
                        <span className="font-mono">telefonszám</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Fontos tanácsok</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      <span>Használj füldugót, ha érzékeny vagy a zajra.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      <span>Ne hagyj értéktárgyakat magukra a fesztivál területén.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      <span>Ismerd meg a vészkijáratok helyét.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      <span>Tiszteld a többi látogató személyes terét.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Accessibility */}
            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Akadálymentesítés
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-300 mb-4">
                    Az Everland Fesztivál minden látogatójának kényelmes és biztonságos élményt kínálunk. A helyszínen a következő lehetőségek állnak rendelkezésre:
                  </p>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      <span>Akadálymentes WC-k és zuhanyzók</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      <span>Külön erre kijelölt, előkelőbb helyek a színpad előtt</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      <span>Segítségnyújtás a személyzettől</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Segítségre van szükséged?</h4>
                  <p className="text-gray-300 mb-4">
                    Kérjük, jelezd előre, ha speciális igényeid vannak, hogy minél jobban segíthessünk a fesztivál alatt.
                  </p>
                  <a 
                    href="mailto:info@everlandfesztival.hu?subject=Akadálymentesítés" 
                    className="inline-flex items-center text-green-400 hover:text-green-300"
                  >
                    <span>Küldj üzenetet</span>
                    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
