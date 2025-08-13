import React from 'react';
import { cn } from '@/lib/utils';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'lead' | 'large' | 'small' | 'muted' | 'gradient';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: React.ElementType;
  gradientColors?: string;
  className?: string;
  children: React.ReactNode;
}

export function Typography({
  variant = 'p',
  as,
  gradientColors = 'from-primary to-accent',
  className,
  children,
  ...props
}: TypographyProps) {
  const Component = as || 'p' as const;
  const baseStyles = 'font-sans leading-relaxed';

  const variantStyles = {
    h1: 'text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent',
    h2: 'text-3xl md:text-5xl font-bold tracking-tight',
    h3: 'text-2xl md:text-4xl font-bold',
    h4: 'text-xl md:text-2xl font-semibold',
    p: 'text-base',
    lead: 'text-xl text-muted-foreground',
    large: 'text-lg font-medium',
    small: 'text-sm font-medium',
    muted: 'text-sm text-muted-foreground',
    gradient: `bg-clip-text text-transparent bg-gradient-to-r ${gradientColors}`,
  };

  // Special case for gradient text
  if (variant === 'gradient') {
    return (
      <Component
        className={cn(
          baseStyles,
          variantStyles.gradient,
          'inline-block',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      className={cn(
        baseStyles,
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

// Export individual components for convenience
export function H1(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h1" as="h1" {...props} />;
}

export function H2(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h2" as="h2" {...props} />;
}

export function H3(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h3" as="h3" {...props} />;
}

export function H4(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h4" as="h4" {...props} />;
}

export function P(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="p" as="p" {...props} />;
}

export function Lead(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="lead" as="p" {...props} />;
}

export function Large(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="large" as="div" {...props} />;
}

export function Small(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="small" as="small" {...props} />;
}

export function Muted(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="muted" as="p" {...props} />;
}

export function GradientText({
  gradientColors = 'from-primary to-accent',
  ...props
}: Omit<TypographyProps, 'variant'> & { gradientColors?: string }) {
  return (
    <Typography
      variant="gradient"
      gradientColors={gradientColors}
      {...props}
    />
  );
}

// Usage examples:
/*
<H1>Heading 1 with Gradient</H1>
<H2>Heading 2</H2>
<H3>Heading 3</H3>
<H4>Heading 4</H4>
<P>Regular paragraph text</P>
<Lead>Lead paragraph text</Lead>
<Large>Large text</Large>
<Small>Small text</Small>
<Muted>Muted text</Muted>
<GradientText gradientColors="from-blue-500 to-purple-600">Custom gradient text</GradientText>
*/
