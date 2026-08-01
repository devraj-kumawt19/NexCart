import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { navLinks } from '../config/navigation';
import { useScrollLock } from '../hooks/useScrollLock';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  adminUrl: string;
}

export default function MobileDrawer({ isOpen, onClose, adminUrl }: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  
  // Prevent page scroll when the modal is open
  useScrollLock(isOpen);

  // Keyboard navigation focus trap inside the drawer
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

  // Close drawer on Escape key press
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

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="relative z-50 md:hidden">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-base-ink/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-out Menu Panel */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }} // Custom ease-out drift curve
            className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-base-alabaster p-6 shadow-2xl border-l border-base-ink/10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            <div className="flex items-center justify-between pb-8">
              <h2 id="drawer-title" className="font-display text-xl tracking-[0.1em] text-base-ink font-semibold">
                BUYORA
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-base-ink hover:text-focal-accent transition-colors duration-200 rounded focus-visible:ring-2 focus-visible:ring-focal-accent"
                aria-label="Close menu"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            <nav className="flex flex-col gap-6" aria-label="Mobile Navigation Menu">
              <ul className="flex flex-col gap-4 text-sm font-medium tracking-wide">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `block py-2 text-sm tracking-widest transition-colors duration-200 ${
                          isActive ? 'text-focal-accent font-semibold' : 'text-base-ink'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
                
                {/* Mobile Admin Panel Link (Only visible if URL configuration is present) */}
                {adminUrl && (
                  <li>
                    <a
                      href={adminUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="block py-2 text-sm tracking-widest text-base-ink hover:text-focal-accent transition-colors duration-200"
                      aria-label="Admin Panel (opens in a new tab)"
                    >
                      ADMIN PANEL
                    </a>
                  </li>
                )}
              </ul>
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
