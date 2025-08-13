import Image from "next/image";
import dynamic from 'next/dynamic';
import { Metadata } from 'next';

// Dynamically import HeroSection as a client component
const HeroSection = dynamic(() => import('@/app/components/home/HeroSection'), { 
  ssr: true 
});

export const metadata: Metadata = {
  title: 'Everland Fesztivál | 2025',
  description: 'A legnagyobb zenei élmény az idén - Everland Fesztivál 2025',
};

export default function Home() {
  return (
    <>
      <HeroSection />
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ne maradj le róla!</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Vedd meg jegyed most és élvezd a nyár legnagyobb zenei élményét kedvezményes áron!
          </p>
          <a
            href="#jegyek"
            className="inline-block bg-white text-purple-900 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-100 transition-colors duration-300"
          >
            Jegyvásárlás
          </a>
        </div>
      </section>
    </>
  );
}
