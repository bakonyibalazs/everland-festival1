'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const socialMedia = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
          clipRule="evenodd"
        />
      </svg>
    ),
    color: 'hover:text-[#1877F2]',
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          clipRule="evenodd"
        />
      </svg>
    ),
    color: 'hover:text-[#E4405F]',
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.04 2.1.63 4.11 2.02 5.64.79 1.01 1.8 1.83 2.95 2.24v5.65c-1.23-.49-2.41-.86-3.6-1.24-.99-.35-1.88-.81-2.6-1.5-.02 2.19 0 4.39 0 6.59 0 .2-.02.38-.06.56-.35 1.49-1.7 2.59-3.27 2.62-1.82.04-3.41-1.3-3.66-3.1-.34-2.4 1.5-4.52 3.87-4.67.38-.02.75 0 1.13.06v-3.4c-3.67-.07-7.1 2.97-7.3 6.81-.25 4.69 3.47 8.6 8.14 8.49 3.64-.09 6.75-2.84 7.18-6.41.06-.51.08-1.04.08-1.56V6.39c.8.6 1.71 1.04 2.71 1.24.19.04.39.06.58.06.25 0 .5-.04.74-.11v-4.9c-.2.03-.41.04-.61.05-1.5.1-2.9-.5-3.84-1.58-.5-.57-.83-1.27-.98-2.02-.05-.2-.09-.41-.13-.62h-1.79z" />
      </svg>
    ),
    color: 'hover:text-[#000000]',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
          clipRule="evenodd"
        />
      </svg>
    ),
    color: 'hover:text-[#FF0000]',
  },
  {
    name: 'Spotify',
    href: 'https://spotify.com',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
    color: 'hover:text-[#1DB954]',
  },
];

const navigation = [
  { name: 'Kezdőlap', href: '/' },
  { name: 'Program', href: '/program' },
  { name: 'Jegyek', href: '/jegyek' },
  { name: 'Információk', href: '/informaciok' },
  { name: 'Kapcsolat', href: '/kapcsolat' },
];

const sponsors = [
  { name: 'The Alt Room', logo: 'https://thealtroom.eu/wp-content/uploads/2025/06/Untitled-50.png' },
  { name: 'Erasmus EU+', logo: 'https://helpingnetworks.com/wp-content/uploads/elementor/thumbs/EYE-logo-qpgqkvup8wc45dezkki14bu4ylk8ix5lru5hrtvemi.png' },
  { name: 'Hegyvidék', logo: 'https://hegyvidekujsag.hu/site/upload/2013/03/ksz_hegyvidek_logo.png' },
  { name: 'Old Spice', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Old-Spice-Logo.png' },
  { name: 'Jagermesiter', logo: 'https://brandeps.com/logo-download/J/Jagermeister-logo-01.png' },
  { name: 'Tier', logo: 'https://www.referandsave.co.uk/wp-content/uploads/2020/06/TIER_RGB_dark-blue-on-green.png' },
  { name: 'Jim Beam', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/ff/Jim_Beam_Logo_2023.svg/1200px-Jim_Beam_Logo_2023.svg.png' },
  { name: 'Unicum', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Unicum_-_logo_%28Hungary%29.svg/1200px-Unicum_-_logo_%28Hungary%29.svg.png' },
];

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          {socialMedia.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-gray-400 ${item.color} transition-colors duration-200`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={item.name}
            >
              <span className="sr-only">{item.name}</span>
              <item.icon className="h-6 w-6" aria-hidden="true" />
            </motion.a>
          ))}
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-sm leading-5 text-gray-400">
            &copy; {currentYear} Everland Fesztivál – Powered by Bloomtone Music Hungary Kft. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm leading-5 ${
                  pathname === item.href
                    ? 'text-purple-400 font-medium'
                    : 'text-gray-400 hover:text-white'
                } transition-colors`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      
      {/* Sponsors Section */}
      <div className="bg-gray-800/50 py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-gray-400">Támogatóink</h3>
          <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className="col-span-1 flex justify-center grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img
                  className="max-h-12 object-contain"
                  src={sponsor.logo}
                  alt={sponsor.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Legal Links */}
      <div className="bg-gray-900 py-4">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-6 text-xs text-gray-500">
            <Link href="/adatvedelmi-nyilatkozat" className="hover:text-white transition-colors">
              Adatvédelmi nyilatkozat
            </Link>
            <span className="hidden md:block">•</span>
            <Link href="/felhasznalasi-feltetelek" className="hover:text-white transition-colors">
              Általános Szerződési Feltételek
            </Link>
            <span className="hidden md:block">•</span>
            <Link href="/impresszum" className="hover:text-white transition-colors">
              Impresszum
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
