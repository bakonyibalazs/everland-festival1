'use client';

import { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type CardVariant = 'default' | 'gradient' | 'outline';
type HoverEffect = 'scale' | 'lift' | 'none';

interface CardBaseProps {
  variant?: CardVariant;
  hoverEffect?: HoverEffect;
  glow?: boolean;
  children: React.ReactNode;
  className?: string;
}

type CardProps = CardBaseProps & Omit<HTMLMotionProps<'div'>, keyof CardBaseProps>;

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({
    className,
    variant = 'default',
    hoverEffect = 'lift',
    glow = true,
    children,
    ...props
  }, ref) => {
    const motionProps: HTMLMotionProps<'div'> = {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { 
        type: 'spring' as const, 
        stiffness: 300, 
        damping: 15 
      },
      whileHover: hoverEffect !== 'none' ? { y: -4 } : undefined,
      ...props
    };

    return (
      <motion.div
        {...motionProps}
        className={cn(
          'relative overflow-hidden rounded-2xl transition-all duration-300',
          'border border-border/50',
          'backdrop-blur-sm',
          {
            'bg-card/50': variant === 'default',
            'bg-gradient-to-br from-card to-card/80': variant === 'gradient',
            'bg-transparent border border-border/30': variant === 'outline',

            'hover:shadow-lg': hoverEffect !== 'none',
            'hover:-translate-y-1': hoverEffect === 'lift',
            'hover:scale-[1.02]': hoverEffect === 'scale',

            'before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-primary/20 before:to-accent/20 before:opacity-0 before:transition-opacity before:duration-300 before:content-[" "] hover:before:opacity-100': glow,
          },
          className
        )}
        ref={ref}
        data-cursor-hover
      >
        <div className="relative z-10 h-full">
          {children}
        </div>
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

// Card Header Component
const CardHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col space-y-1.5 p-6 pb-2", className)}
    {...props}
  />
);

// Card Title Component
const CardTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={cn(
      "text-2xl font-bold leading-none tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent",
      className
    )}
    {...props}
  />
);

// Card Description Component
const CardDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
);

// Card Content Component
const CardContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
);

// Card Footer Component
const CardFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex items-center p-6 pt-0 mt-auto", className)}
    {...props}
  />
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };

// Usage example:
/*
<Card className="max-w-sm">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description goes here</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
*/
