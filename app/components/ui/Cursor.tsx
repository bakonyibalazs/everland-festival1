'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CursorProps {
  className?: string;
  size?: number;
  color?: string;
  opacity?: number;
  scaleOnHover?: boolean;
  blur?: boolean;
}

export function Cursor({
  className,
  size = 24,
  color = 'rgba(255, 255, 255, 0.2)',
  opacity = 1,
  scaleOnHover = true,
  blur = true,
}: CursorProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorScale = useMotionValue(1);
  
  // Smooth the cursor movement with spring physics
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const cursorScaleSpring = useSpring(cursorScale, {
    damping: 15,
    stiffness: 300,
  });

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      setIsMobile(isMobileDevice);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Handle cursor movement and hover effects
  useEffect(() => {
    if (isMobile) return;
    
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - size / 2);
      cursorY.set(e.clientY - size / 2);
    };

    // Handle hover effects on elements with data-cursor-hover attribute
    const handleHoverStart = () => {
      if (scaleOnHover) {
        cursorScale.set(1.5);
      }
      setIsHovered(true);
    };

    const handleHoverEnd = () => {
      cursorScale.set(1);
      setIsHovered(false);
    };

    // Add event listeners
    window.addEventListener('mousemove', moveCursor);
    
    const hoverElements = document.querySelectorAll('[data-cursor-hover]');
    hoverElements.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverStart);
      el.addEventListener('mouseleave', handleHoverEnd);
    });

    // Clean up event listeners
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });
    };
  }, [cursorX, cursorY, cursorScale, size, scaleOnHover, isMobile]);
  
  // Don't render cursor on mobile devices
  if (isMobile) return null;

  return (
    <motion.div
      className={cn(
        'fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference',
        className
      )}
      style={{
        width: size,
        height: size,
        x: cursorXSpring,
        y: cursorYSpring,
        scale: cursorScaleSpring,
        opacity,
        transition: 'opacity 0.3s ease',
      }}
    >
      <motion.div
        className={cn(
          'w-full h-full rounded-full',
          blur && 'backdrop-blur-sm',
          isHovered ? 'bg-white' : 'bg-white/20'
        )}
        style={{
          backgroundColor: isHovered ? 'white' : color,
          transition: 'background-color 0.2s ease, transform 0.2s ease',
        }}
        animate={{
          scale: isHovered ? [1, 0.8, 1.2] : 1,
        }}
        transition={{
          duration: 0.5,
          ease: 'easeInOut',
          times: [0, 0.2, 1],
        }}
      />
    </motion.div>
  );
}

// Cursor context for advanced usage
import { createContext, useContext } from 'react';

type CursorContextType = {
  setCursorText: (text: string) => void;
  setCursorVariant: (variant: string) => void;
};

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState('default');

  return (
    <CursorContext.Provider value={{ setCursorText, setCursorVariant }}>
      {children}
      <Cursor />
      {cursorText && (
        <motion.div
          className="fixed z-[9998] pointer-events-none px-3 py-1.5 text-sm font-medium bg-white text-black rounded-full whitespace-nowrap"
          style={{
            x: 0, // Position will be set by JS
            y: 0, // Position will be set by JS
          }}
          animate={{
            opacity: cursorText ? 1 : 0,
            scale: cursorText ? 1 : 0.8,
          }}
        >
          {cursorText}
        </motion.div>
      )}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);
  if (context === undefined) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
}

// Usage example:
/*
// In your layout.tsx:
import { CursorProvider } from '@/components/ui/Cursor';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <CursorProvider>
          {children}
        </CursorProvider>
      </body>
    </html>
  );
}

// In any component:
import { useCursor } from '@/components/ui/Cursor';

function MyComponent() {
  const { setCursorText, setCursorVariant } = useCursor();
  
  return (
    <button
      onMouseEnter={() => setCursorText('Click me!')}
      onMouseLeave={() => setCursorText('')}
    >
      Hover me
    </button>
  );
}
*/
