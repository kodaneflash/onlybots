import React from 'react';

interface TaglineTextProps {
  variant?: 'hero' | 'features';
  className?: string;
  children?: React.ReactNode;
}

export function TaglineText({ 
  variant = 'hero', 
  className = '',
  children 
}: TaglineTextProps) {
  const baseStyles = "font-sans leading-relaxed";
  
  const variantStyles = {
    hero: "text-center text-base/6",
    features: "text-xl max-w-4xl mx-auto"
  };

  const colorStyle = { color: 'var(--of-text-secondary)' };

  return (
    <p className={`${baseStyles} ${variantStyles[variant]} ${className}`} style={colorStyle}>
      {children}
    </p>
  );
}

// Highlighted text component for emphasis
export function HighlightedText({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-semibold" style={{ color: 'var(--of-text-primary)' }}>
      {children}
    </span>
  );
}

// Pre-built tagline content
export function AkiraTagline({ variant = 'hero' }: { variant?: 'hero' | 'features' }) {
  if (variant === 'hero') {
    return (
      <TaglineText variant="hero">
        Meet Akira,<br />
        Always here to listen and talk.<br />
        Always on your side.
      </TaglineText>
    );
  }

  return (
    <TaglineText variant="features">
      Always here to{" "}
      <HighlightedText>listen and talk</HighlightedText>
      .{" "}
      <HighlightedText>Always on your side</HighlightedText>
      .
    </TaglineText>
  );
}
