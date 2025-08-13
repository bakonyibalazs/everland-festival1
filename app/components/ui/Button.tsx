'use client';

import { forwardRef, MouseEventHandler } from 'react';
import { motion, type MotionProps } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonVariant = 'default' | 'outline' | 'ghost' | 'link' | 'gradient';
type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

// Base button props without motion props
interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  className?: string;
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
}

// Common props for both button and link variants
interface CommonButtonProps extends BaseButtonProps {
  // Motion props
  motionProps?: Omit<MotionProps, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag' | 'style' | 'onHoverStart' | 'onHoverEnd' | 'onViewportEnter' | 'onViewportLeave'>;
}

// Button-specific props
interface ButtonAsButtonProps extends CommonButtonProps {
  as?: 'button';
  href?: never;
  type?: 'button' | 'submit' | 'reset';
}

// Link-specific props
interface ButtonAsLinkProps extends CommonButtonProps {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    isLoading = false,
    disabled = false,
    as = 'button',
    onClick,
    motionProps = {}, // Use provided motionProps or empty object
    // Other props
    ...props
  }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    
    const variantStyles = {
      default: 'bg-primary text-primary-foreground hover:bg-primary/90',
      outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      ghost: 'hover:bg-accent hover:text-accent-foreground',
      link: 'text-primary underline-offset-4 hover:underline',
      gradient: 'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90',
    };
    
    const sizeStyles = {
      default: 'h-10 py-2 px-4',
      sm: 'h-9 px-3 rounded-md',
      lg: 'h-11 px-8 rounded-md',
      icon: 'h-10 w-10',
    };
    
    const buttonClasses = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className
    );
    
    // If it's a link
    if (as === 'a') {
      const { href, target, rel, ...rest } = props as ButtonAsLinkProps;
      
      return (
        <Link
          href={href}
          className={buttonClasses}
          ref={ref as React.Ref<HTMLAnchorElement>}
          target={target}
          rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
          onClick={onClick}
          {...rest}
        >
          <motion.span {...motionProps}>
            {isLoading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              props.children
            )}
          </motion.span>
        </Link>
      );
    }
    
    // Default to button element
    const { type = 'button', ...buttonProps } = props as ButtonAsButtonProps;
    
    // Create a clean motion props object without conflicting HTML attributes
    const {
      whileHover,
      whileTap = { scale: 0.98 },
      animate,
      initial,
      exit,
      transition,
      ...cleanMotionProps
    } = motionProps as Omit<MotionProps, keyof React.HTMLAttributes<HTMLButtonElement>>;
    
    return (
      <motion.button
        type={type}
        className={buttonClasses}
        ref={ref as React.Ref<HTMLButtonElement>}
        disabled={isLoading || disabled}
        onClick={onClick}
        whileHover={whileHover}
        whileTap={whileTap}
        animate={animate}
        initial={initial}
        exit={exit}
        transition={transition}
        {...cleanMotionProps}
        {...buttonProps}
      >
        {isLoading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          props.children
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };

// Usage examples:
// <Button>Default</Button>
// <Button variant="gradient" size="lg">Gradient</Button>
// <Button variant="outline">Outline</Button>
// <Button variant="ghost">Ghost</Button>
// <Button variant="link">Link</Button>
