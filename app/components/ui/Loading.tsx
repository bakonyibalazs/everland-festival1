'use client';

import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
    },
  },
};

const bounce: Variants = {
  hidden: { y: 0 },
  show: {
    y: [0, -10, 0],
    transition: {
      repeat: Infinity,
      repeatType: 'reverse' as const,
      duration: 0.8,
    },
  },
};

interface LoadingProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'accent' | 'white';
}

export function Loading({ className, size = 'md', color = 'primary' }: LoadingProps) {
  const sizeClasses = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-4 w-4',
  };

  const colorClasses = {
    primary: 'bg-primary',
    accent: 'bg-accent',
    white: 'bg-white',
  };

  return (
    <motion.div
      className={cn('flex items-center justify-center space-x-2', className)}
      variants={container}
      initial="hidden"
      animate="show"
    >
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={cn('rounded-full', sizeClasses[size], colorClasses[color])}
          variants={item}
          custom={i}
          animate="show"
          initial="hidden"
        >
          <motion.div
            variants={bounce}
            animate="show"
            initial="hidden"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

// Full page loading overlay
export function FullPageLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="text-center">
        <Loading size="lg" className="mb-4" />
        <p className="text-muted-foreground">Betöltés...</p>
      </div>
    </div>
  );
}

// Usage examples:
/*
// Basic loading
<Loading />

// With custom size and color
<Loading size="lg" color="accent" />

// Full page loading overlay
<FullPageLoading />
*/
