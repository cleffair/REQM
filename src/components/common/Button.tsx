import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'neon';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

interface LinkButtonProps extends BaseProps {
  to: string;
  href?: never;
  onClick?: never;
  disabled?: never;
  title?: string;
}

interface AnchorButtonProps extends BaseProps {
  href: string;
  to?: never;
  external?: boolean;
  onClick?: never;
  disabled?: never;
  title?: string;
}

interface NativeButtonProps extends BaseProps {
  to?: never;
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  title?: string;
  ariaLabel?: string;
}

type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

// Light sweep that crosses filled buttons on hover (pseudo-element, no extra markup).
const SHINE_CLASSES =
  'overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:-translate-x-[150%] before:skew-x-[-18deg] before:bg-gradient-to-r before:from-transparent before:via-white/35 before:to-transparent before:transition-transform before:duration-[900ms] before:ease-cinematic hover:before:translate-x-[320%]';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: `bg-[#D71936] text-[#F2F0F5] hover:bg-[#FF2A45] clip-angled-sm shadow-[0_0_24px_rgba(215,25,54,0.22)] hover:shadow-[0_0_34px_rgba(255,42,69,0.45)] ${SHINE_CLASSES}`,
  secondary:
    'border border-white/20 bg-white/[0.03] text-[#F2F0F5] hover:border-[#D9D9E0]/55 hover:bg-white/[0.07]',
  ghost:
    'text-[#A5A0AB] hover:text-[#F2F0F5] px-0',
  neon: `border border-[#FF2A45]/60 bg-[#FF2A45]/10 text-[#F2F0F5] hover:border-[#FF2A45] hover:bg-[#FF2A45]/20 clip-angled-sm shadow-[0_0_20px_rgba(255,42,69,0.16)] hover:shadow-[0_0_28px_rgba(255,42,69,0.34)] ${SHINE_CLASSES}`,
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[11px] tracking-[0.18em]',
  md: 'h-11 px-6 text-xs tracking-[0.18em]',
  lg: 'h-12 px-8 text-xs tracking-[0.2em]',
};

const DISABLED_CLASSES =
  'cursor-not-allowed opacity-55 before:hidden hover:bg-inherit hover:border-inherit hover:shadow-none';

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    icon,
    iconPosition = 'right',
  } = props;

  const prefersReducedMotion = useReducedMotion();

  const isDisabled = 'disabled' in props && Boolean(props.disabled);

  const classes = [
    'group relative inline-flex items-center justify-center gap-2.5 font-display font-medium uppercase whitespace-nowrap transition-all duration-300 ease-cinematic select-none',
    VARIANT_CLASSES[variant],
    variant === 'ghost' ? 'text-xs tracking-[0.18em]' : SIZE_CLASSES[size],
    isDisabled ? DISABLED_CLASSES : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  const motionProps =
    !prefersReducedMotion && !isDisabled
      ? { whileHover: { y: -1 }, whileTap: { scale: 0.98 } }
      : {};

  if ('to' in props && props.to) {
    return (
      <motion.span className="inline-flex" {...motionProps}>
        <Link to={props.to} className={classes} title={props.title}>
          {content}
        </Link>
      </motion.span>
    );
  }

  if ('href' in props && props.href) {
    const externalProps = props.external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};

    return (
      <motion.span className="inline-flex" {...motionProps}>
        <a href={props.href} className={classes} title={props.title} {...externalProps}>
          {content}
        </a>
      </motion.span>
    );
  }

  const nativeProps = props as NativeButtonProps;

  return (
    <motion.button
      type={nativeProps.type ?? 'button'}
      onClick={nativeProps.onClick}
      disabled={nativeProps.disabled}
      title={nativeProps.title}
      aria-label={nativeProps.ariaLabel}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}

