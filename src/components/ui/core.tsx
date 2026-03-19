import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  purpose?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, purpose, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200 active:bg-blue-800 active:scale-95 active:shadow-inner transition-all duration-200 ring-offset-2 focus:ring-2 focus:ring-blue-500',
      secondary: 'bg-blue-50 text-blue-700 hover:bg-blue-100 active:bg-blue-200 active:scale-95 active:shadow-inner transition-all duration-200 ring-offset-2 focus:ring-2 focus:ring-blue-500',
      outline: 'border-2 border-slate-200 bg-transparent hover:border-blue-300 hover:text-blue-600 active:bg-blue-50 active:scale-95 active:border-blue-400 active:shadow-inner transition-all duration-200 ring-offset-2 focus:ring-2 focus:ring-blue-500',
      ghost: 'bg-transparent hover:bg-slate-100 text-slate-600 active:bg-slate-200 active:scale-95 active:shadow-inner transition-all duration-200 ring-offset-2 focus:ring-2 focus:ring-blue-500',
      danger: 'bg-red-50 text-red-600 hover:bg-red-100 active:bg-red-200 active:scale-95 active:shadow-inner transition-all duration-200 ring-offset-2 focus:ring-2 focus:ring-red-500',
    };

    const sizes = {
      sm: 'h-9 px-3 text-xs font-black uppercase tracking-wider rounded-lg',
      md: 'h-11 px-5 text-sm font-black uppercase tracking-wider rounded-xl',
      lg: 'h-13 px-8 text-base font-black uppercase tracking-wider rounded-2xl',
      icon: 'h-10 w-10 flex items-center justify-center rounded-xl',
    };

    return (
      <button
        ref={ref}
        title={purpose}
        className={cn(
          'inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none focus:outline-none transition-all',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
        ) : (
          children
        )}
      </button>
    );
  }
);

export const Card = ({ className, children, onClick }: { className?: string; children: React.ReactNode; onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={cn(
      'rounded-[2.5rem] border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300',
      onClick && 'cursor-pointer hover:border-blue-200 hover:shadow-lg active:scale-[0.99] active:bg-slate-50 active:shadow-inner',
      className
    )}
  >
    {children}
  </div>
);

export const Badge = ({ children, variant = 'primary', className, onClick }: { children: React.ReactNode; variant?: 'primary' | 'secondary'; className?: string; onClick?: () => void }) => (
  <span 
    onClick={onClick}
    className={cn(
      'inline-flex items-center rounded-xl px-2.5 py-1 text-[10px] font-black uppercase tracking-wider transition-all duration-200',
      variant === 'primary' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-500',
      onClick && 'cursor-pointer hover:bg-blue-500 hover:text-white active:scale-95 active:shadow-inner active:bg-blue-700',
      className
    )}
  >
    {children}
  </span>
);

export const Input = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      'flex h-12 w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-4 py-2 text-sm font-bold transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-0 placeholder:text-slate-400 shadow-sm active:bg-white',
      className
    )}
    {...props}
  />
);

export const Textarea = ({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    className={cn(
      'flex min-h-[100px] w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-4 py-3 text-sm font-bold transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-0 placeholder:text-slate-400 shadow-sm active:bg-white',
      className
    )}
    {...props}
  />
);

export const Modal = ({ isOpen, onClose, title, description, children }: { isOpen: boolean; onClose: () => void; title: string; description?: string; children: React.ReactNode }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg rounded-[2.5rem] bg-white p-6 shadow-2xl md:p-8 overflow-hidden z-[1001] border-2 border-white/50"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900">{title}</h2>
                {description && <p className="text-xs text-slate-500 font-black uppercase tracking-widest mt-1">{description}</p>}
              </div>
              <button 
                onClick={onClose} 
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors active:scale-90"
              >
                <X size={20} />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto scrollbar-hide pr-2">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};