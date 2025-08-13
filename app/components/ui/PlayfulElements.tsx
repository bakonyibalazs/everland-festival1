'use client';

import { motion, SVGMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type SVGElementAttributes = React.SVGAttributes<SVGElement>;

interface SquiggleProps extends Omit<SVGMotionProps<'svg'>, keyof SVGElementAttributes> {
  className?: string;
  color?: string;
  width?: number;
  height?: number;
  path?: string;
}

export function Squiggle({
  className,
  color = 'currentColor',
  width = 200,
  height = 40,
  path = 'M0,20 C50,0 50,40 100,20 C150,0 150,40 200,20',
  ...props
}: SquiggleProps) {
  return (
    <motion.svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('squiggle', className)}
      {...props}
    >
      <motion.path
        d={path}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          duration: 1,
          ease: 'easeInOut',
        }}
      />
    </motion.svg>
  );
}

interface DoodleCircleProps {
  className?: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function DoodleCircle({
  className,
  size = 24,
  color = 'currentColor',
  strokeWidth = 2,
}: DoodleCircleProps) {
  return (
    <motion.div
      className={cn('relative', className)}
      initial={{ rotate: 0 }}
      animate={{ rotate: 360 }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 2,
            ease: 'easeInOut',
          }}
        />
      </svg>
    </motion.div>
  );
}

interface DoodleArrowProps {
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  color?: string;
  size?: number;
}

export function DoodleArrow({
  className,
  direction = 'right',
  color = 'currentColor',
  size = 24,
}: DoodleArrowProps) {
  const rotation = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
  }[direction];

  return (
    <motion.div
      className={cn('inline-block', className)}
      initial={{ x: 0, opacity: 0.7 }}
      animate={{
        x: direction === 'right' ? [0, 8, 0] : direction === 'left' ? [0, -8, 0] : 0,
        y: direction === 'down' ? [0, 8, 0] : direction === 'up' ? [0, -8, 0] : 0,
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M5 12H19M19 12L12 5M19 12L12 19"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 1,
            ease: 'easeInOut',
          }}
        />
      </svg>
    </motion.div>
  );
}

interface DoodleStarProps {
  className?: string;
  size?: number;
  color?: string;
  points?: number;
}

export function DoodleStar({
  className,
  size = 24,
  color = 'currentColor',
  points = 5,
}: DoodleStarProps) {
  const angle = (2 * Math.PI) / points;
  const outerRadius = size / 2;
  const innerRadius = outerRadius * 0.4;

  let path = '';
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const x = size / 2 + radius * Math.sin(i * angle);
    const y = size / 2 - radius * Math.cos(i * angle);
    if (i === 0) {
      path += `M ${x} ${y}`;
    } else {
      path += ` L ${x} ${y}`;
    }
  }
  path += ' Z';

  return (
    <motion.div
      className={cn('inline-block', className)}
      animate={{
        rotate: [0, 180],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <motion.path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 1,
            ease: 'easeInOut',
          }}
        />
      </svg>
    </motion.div>
  );
}

// Usage example:
/*
import { Squiggle, DoodleCircle, DoodleArrow, DoodleStar } from '@/components/ui/PlayfulElements';

// In your component:
<div className="relative">
  <h2 className="text-3xl font-bold mb-4">Title</h2>
  <Squiggle 
    className="absolute -bottom-2 left-0 w-24 text-primary"
    color="#8B5CF6"
  />
  
  <div className="flex items-center gap-2 mt-8">
    <span>Scroll down</span>
    <DoodleArrow direction="down" color="#EC4899" />
  </div>
  
  <div className="absolute top-4 right-4">
    <DoodleCircle size={40} color="#10B981" />
  </div>
  
  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
    <DoodleStar size={32} color="#F59E0B" points={6} />
  </div>
</div>
*/
