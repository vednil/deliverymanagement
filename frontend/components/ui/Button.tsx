import clsx from 'clsx';
import { ReactNode } from 'react';
import Spinner from './Spinner';

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

export default function Button({
  children,
  onClick,
  disabled,
  loading,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button'
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none ring-offset-1 focus:ring-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-[rgb(var(--primary))] text-[rgb(var(--on-primary))] hover:opacity-90 focus:ring-[rgb(var(--ring))]',
    secondary: 'bg-[rgb(var(--card))] text-[rgb(var(--text))] border border-base hover:bg-[rgb(var(--muted))] focus:ring-[rgb(var(--ring))]',
    ghost: 'bg-transparent text-[rgb(var(--text))] hover:bg-[rgb(var(--muted))] focus:ring-[rgb(var(--ring))]'
  } as const;
  const sizes = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-sm px-4 py-2'
  } as const;
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading} className={clsx(base, variants[variant], sizes[size], className)}>
      {loading && <Spinner className="mr-2 h-4 w-4" />}
      {children}
    </button>
  );
}


