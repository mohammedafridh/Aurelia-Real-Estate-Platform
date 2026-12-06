'use client';

import React, { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { Building2 } from 'lucide-react';

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallbackTitle?: string;
}

export function SafeImage({
  fallbackTitle,
  className,
  alt,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-deep via-primary to-primary-hover text-on-primary/90 p-6 text-center ${className ?? ''}`}
      >
        <Building2 className="w-7 h-7 text-accent" aria-hidden="true" />
        <span className="font-headline text-sm tracking-wide">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
