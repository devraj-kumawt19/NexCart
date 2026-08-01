import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useScrollLock } from '../../hooks/useScrollLock';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right' | 'top' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'full';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Drawer({
  isOpen,
  onClose,
  position = 'right',
  size = 'sm',
  title,
  children,
  className = '',
}: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  // Lock background window scrolls on mount
  useScrollLock(isOpen);

  // Capture active element and restore focus on dismiss
  useEffect(() => {
    if (!isOpen) return;

    previousFocus.current = document.activeElement as HTMLElement;

    return () => {
      previousFocus.current?.focus();
    };
  }, [isOpen]);

  // Focus trap inside the drawer panel
  useEffect(() => {
    if (!isOpen) return;

    const focusableElements = drawerRef.current?.querySelectorAll(
      'a[href], button, textarea, input, select'
    );
    if (!focusableElements || focusableElements.length === 0) return;

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    function handleTab(e: KeyboardEvent) {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    }

    window.addEventListener('keydown', handleTab);
    firstElement.focus();
    
    return () => window.removeEventListener('keydown', handleTab);
  }, [isOpen]);

  // Escape keydown listener
  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const slideTransitions = {
    left: { initial: { x: '-100%' }, animate: { x: 0 }, exit: { x: '-100%' } },
    right: { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } },
    top: { initial: { y: '-100%' }, animate: { y: 0 }, exit: { y: '-100%' } },
    bottom: { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } },
  };

  const sizeClasses = {
    sm: 'max-w-xs',
    md: 'max-w-md',
    lg: 'max-w-lg',
    full: 'max-w-full',
  };

  const layoutClasses = {
    left: `left-0 top-0 bottom-0 w-full ${sizeClasses[size]} border-r`,
    right: `right-0 top-0 bottom-0 w-full ${sizeClasses[size]} border-l`,
    top: 'top-0 left-0 right-0 h-1/2 border-b',
    bottom: 'bottom-0 left-0 right-0 h-1/2 border-t',
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-base-ink/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer Slide-out Panel */}
          <motion.div
            ref={drawerRef}
            initial={slideTransitions[position].initial}
            animate={slideTransitions[position].animate}
            exit={slideTransitions[position].exit}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={`fixed bg-base-alabaster p-6 shadow-2xl border-base-ink/10 flex flex-col gap-6 ${
              layoutClasses[position]
            } ${className}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              {title ? (
                <h2 id="drawer-title" className="font-display text-lg text-base-ink font-semibold uppercase tracking-wide">
                  {title}
                </h2>
              ) : (
                <div id="drawer-title" className="sr-only">Side Drawer</div>
              )}
              
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-muted-ink hover:text-base-ink hover:bg-surface-light rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent"
                aria-label="Close panel"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto text-sm text-base-ink">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
