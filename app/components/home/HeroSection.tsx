'use client';

import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '../ui/Button';
import { H1, H2, P } from '../ui/Typography';
import { DoodleCircle, DoodleStar, DoodleArrow } from '../ui/PlayfulElements';
import { VideoBackground } from '../ui/VideoBackground';

export default function HeroSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 15,
      } as const
    },
  };

  return (
    <section 
      ref={targetRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full bg-black">
        <div className="relative w-full h-full">
          <VideoBackground 
            src="/videos/hero-background-optimized.mp4" 
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      </div>

      {/* Decorative elements */}
      <DoodleCircle 
        className="absolute top-1/4 left-1/4 text-primary/20" 
        size={120}
      />
      <DoodleStar 
        className="absolute bottom-1/4 right-1/4 text-accent/20"
        size={80}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="text-center max-w-4xl mx-auto relative"
          style={{ opacity }}
        >

          <motion.div variants={item} className="mb-6">
            <motion.span 
              className="inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold tracking-wider text-primary-foreground uppercase rounded-full bg-gradient-to-r from-primary to-accent"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              2026. Július 24-26.
              <DoodleStar size={16} color="currentColor" />
            </motion.span>
          </motion.div>

          <motion.h1 
            variants={item}
            className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent"
          >
            EVERLAND
            <span className="block text-3xl md:text-5xl font-normal mt-2 text-foreground/80">Fesztivál 2026</span>
          </motion.h1>

          <motion.p 
            variants={item}
            className="text-xl md:text-2xl text-foreground/80 mb-10 max-w-2xl mx-auto font-knewave"
            style={{ fontFamily: 'var(--font-knewave), system-ui, sans-serif' }}
          >
            LIVE THE NOW, OWN FOREVER
          </motion.p>

          <motion.div 
            variants={item} 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
          >
            <Button 
              as="a"
              href="/jegyek" 
              variant="gradient" 
              size="lg"
              className="group relative overflow-hidden inline-flex items-center"
            >
              <span className="relative z-10">Jegyvásárlás</span>
              <DoodleArrow 
                className="ml-2 -mr-1 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" 
                color="currentColor" 
                size={20} 
              />
            </Button>
            
            <Button 
              as="a"
              href="/program" 
              variant="outline" 
              size="lg"
              className="group relative"
            >
              <span className="relative z-10">Line-Up</span>
            </Button>
          </motion.div>

          {/* Scroll indicator - moved outside the main content container */}
          <motion.div 
            variants={item}
            className="absolute -bottom-16 sm:-bottom-20 left-0 right-0 flex flex-col items-center pointer-events-none"
          >
            <span className="text-sm text-foreground/60 mb-1">Görgess lejjebb</span>
            <div className="animate-bounce">
              <DoodleArrow direction="down" color="currentColor" size={20} />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}
