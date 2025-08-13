'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import dynamic from 'next/dynamic';

// Dynamically import components with no SSR to avoid hydration issues
const ContactForm = dynamic(() => import('./ContactForm'), { ssr: false });
const ContactInfo = dynamic(() => import('./ContactInfo'), { ssr: false });
const Map = dynamic(() => import('@/app/components/Map'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-gray-900/50 rounded-xl flex items-center justify-center">
      <div className="animate-pulse text-gray-500">Térkép betöltése...</div>
    </div>
  )
});

export default function ContactPage() {
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Festival location coordinates (Szeged, Hungary)
  const festivalLocation = {
    lat: 46.2530,
    lng: 20.1414
  };

  return (
    <div className="min-h-screen bg-black text-white pt-20 lg:pt-24 pb-12 lg:pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: headerInView ? 1 : 0, y: headerInView ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16 px-2"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Kapcsolat
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Lépj velünk kapcsolatba kérdéseddel,<br className="sm:hidden" /> vagy látogass el hozzánk személyesen!
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto space-y-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px 0px 0px 0px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ContactForm />
            </motion.div>
            
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px 0px 0px 0px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:sticky lg:top-24 lg:mb-8 h-fit"
            >
              <ContactInfo />
            </motion.div>
          </div>

          {/* Map Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px 0px 0px 0px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full"
            id="location"
          >
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                Helyszín
              </h2>
              <p className="text-gray-400">Találj meg minket könnyedén a térképen</p>
            </div>
            
            <Map 
              center={festivalLocation} 
              zoom={15}
              className="w-full h-[400px] md:h-[500px]"
            />

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800/50">
                <h3 className="text-lg font-semibold mb-3 text-white">Címünk</h3>
                <address className="not-italic">
                  <p className="text-gray-300">Szinyei Merse Pál utca 21. 1/5</p>
                  <p className="text-gray-300">1063 Budapest</p>
                  <p className="text-gray-300">Magyarország</p>
                  
                  <a 
                    href="https://maps.google.com/maps?q=46.2530,20.1414" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center mt-4 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Megnyitás a Térképen
                  </a>
                </address>
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800/50">
                <h3 className="text-lg font-semibold mb-3 text-white">Megközelítés</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-600/20 text-purple-400 text-sm font-bold mr-3 flex-shrink-0">1</span>
                    <span className="text-gray-300">Tömegközlekedéssel a  buszokkal</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-600/20 text-purple-400 text-sm font-bold mr-3 flex-shrink-0">2</span>
                    <span className="text-gray-300">Autóval</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-600/20 text-purple-400 text-sm font-bold mr-3 flex-shrink-0">3</span>
                    <span className="text-gray-300">Kerékpárral kijelölt kerékpárutakon</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}
