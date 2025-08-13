'use client';

import { motion } from 'framer-motion';

const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://facebook.com/everlandfesztival',
    icon: (
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    ),
    color: 'text-blue-500',
    bg: 'bg-blue-500/10 hover:bg-blue-500/20',
    hoverColor: 'hover:text-blue-400',
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/everlandfesztival',
    icon: (
      <>
        <rect x={2} y={2} width={20} height={20} rx={5} />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    color: 'text-pink-500',
    bg: 'bg-pink-500/10 hover:bg-pink-500/20',
    hoverColor: 'hover:text-pink-400',
  },
  {
    name: 'TikTok',
    url: 'https://tiktok.com/@everlandfesztival',
    icon: (
      <path d="M12 12a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
    color: 'text-black dark:text-white',
    bg: 'bg-gray-800/10 dark:bg-gray-200/10 hover:bg-gray-800/20 dark:hover:bg-gray-200/20',
    hoverColor: 'hover:text-gray-300 dark:hover:text-gray-100',
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/everlandfesztival',
    icon: (
      <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z" />
    ),
    color: 'text-red-500',
    bg: 'bg-red-500/10 hover:bg-red-500/20',
    hoverColor: 'hover:text-red-400',
  },
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/user/everlandfesztival',
    icon: (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.61 14.44c-.3.43-.86.56-1.29.26-1.69-1.03-3.8-1.26-6.3-.69-.5.12-.93-.3-1.05-.8-.12-.5.31-.94.81-1.05 2.9-.69 5.4-.44 7.4.79.44.27.56.85.28 1.28zm1.12-2.73c-.38.54-1.04.72-1.59.4-2.3-1.41-5.8-1.82-8.5-.99-.64.2-1.22-.22-1.42-.86-.2-.64.22-1.23.86-1.42 3.2-.96 7.2-.49 9.8 1.13.55.33.72 1.05.4 1.59zm.1-2.95c-2.8-1.66-7.4-1.81-10.1-.96-.8.24-1.05-.26-1.25-.6-.2-.34-.45-.99.25-1.37 3.2-1.5 8.4-1.32 11.6.75.35.2.5.65.3 1s-.65.5-1 .3z" />
    ),
    color: 'text-green-500',
    bg: 'bg-green-500/10 hover:bg-green-500/20',
    hoverColor: 'hover:text-green-400',
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-800/50"
      >
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Elérhetőségeink
        </h2>
        
        <div className="space-y-6">
          <div className="flex items-start">
            <div className="flex-shrink-0 bg-purple-600/20 p-3 rounded-lg">
              <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-white">E-mail</h3>
              <a 
                href="mailto:info@everlandfesztival.hu" 
                className="text-gray-400 hover:text-purple-400 transition-colors duration-200 flex items-center group"
              >
                <span className="border-b border-dashed border-transparent group-hover:border-purple-400 transition-colors">
                  info@everland.hu
                </span>
                <svg className="w-4 h-4 ml-1.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 bg-purple-600/20 p-3 rounded-lg">
              <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-white">Telefon</h3>
              <a 
                href="tel:+36701234567" 
                className="text-gray-400 hover:text-purple-400 transition-colors duration-200 inline-flex items-center group"
              >
                <span className="border-b border-dashed border-transparent group-hover:border-purple-400 transition-colors">
                  +36 70 401 8473
                </span>
              </a>
              <p className="text-sm text-gray-500 mt-1.5 flex items-center">
                <svg className="w-3.5 h-3.5 mr-1.5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Hétfőtől péntekig 10:00-18:00 között
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 bg-purple-600/20 p-3 rounded-lg">
              <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-white">Címünk</h3>
              <p className="text-gray-400">
                1063 Budapest,<br />
                Szinyei Merse Pál utca 21 1/5<br />
                Magyarország
              </p>
            </div>
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-800/50"
      >
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Kövess minket
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {socialLinks.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className={`flex flex-col items-center justify-center p-4 rounded-xl ${social.bg} transition-all duration-200 group`}
            >
              <svg
                className={`w-6 h-6 ${social.color} ${social.hoverColor} transition-colors duration-200`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {social.icon}
              </svg>
              <span className="mt-2 text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                {social.name}
              </span>
            </motion.a>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-3">Iratkozz fel hírlevelünkre</h3>
          <div className="flex">
            <input
              type="email"
              placeholder="email@pelda.hu"
              className="flex-1 px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-l-lg focus:ring-2 focus:ring-purple-600/80 focus:border-transparent text-white placeholder-gray-500 outline-none transition-all duration-200"
            />
            <button
              type="button"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 rounded-r-lg font-medium transition-all duration-200 flex items-center"
            >
              <span className="hidden sm:inline">Feliratkozás</span>
              <svg className="w-5 h-5 sm:ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Feliratkozással elfogadod az adatvédelmi szabályzatunkat.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
