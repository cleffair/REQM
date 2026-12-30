import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

export function Container({
  children,
  className = '',
  size = 'default',
}: ContainerProps) {
  const widthClass =
    size === 'narrow'
      ? 'max-w-5xl'
      : size === 'wide'
        ? 'max-w-[100rem]'
        : 'max-w-content';

  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-14 ${widthClass} ${className}`}
    >
      {children}
    </div>
  );
}

