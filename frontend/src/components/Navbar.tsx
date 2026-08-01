import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, User, ShoppingBag, Menu, LogOut, Package } from 'lucide-react';
import { useShop } from '../hooks/useShop';
import { useAuth } from '../hooks/useAuth';
import { navLinks } from '../config/navigation';
import MobileDrawer from './MobileDrawer';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const { setShowSearch, getCartCount, navigate, token } = useShop();
  const { logout } = useAuth();
  
  const cartCount = getCartCount();
  const adminUrl = import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174';

  // Conditionally bind click outside event listener only when profile dropdown is open
  useEffect(() => {
    if (!profileOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileOpen]);

  // Conditionally bind Escape keydown listener only when profile dropdown is open
  useEffect(() => {
    if (!profileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setProfileOpen(false);
      }
    }
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [profileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-base-ink/10 bg-base-alabaster/80 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 flex h-20 items-center justify-between">
        
        {/* Logo Section */}
        <Link 
          to="/" 
          className="flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-focal-accent focus-visible:ring-offset-2 rounded"
          aria-label="Buyora Home"
        >
          <span className="font-display text-2xl tracking-[0.1em] text-base-ink font-semibold">
            BUYORA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          <ul className="flex items-center gap-8 text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <li key={link.path} className="relative py-2">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `relative text-xs tracking-widest transition-colors duration-200 hover:text-focal-accent focus-visible:outline-none focus-visible:text-focal-accent ${
                      isActive ? 'text-base-ink font-semibold' : 'text-muted-ink'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeUnderline"
                          className="absolute bottom-[-10px] left-0 right-0 h-[2px] bg-focal-accent"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Controls Panel */}
        <div className="flex items-center gap-4 sm:gap-6">
          
          {/* Search Trigger */}
          <button
            onClick={() => {
              setShowSearch(true);
              setTimeout(() => {
                const searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.focus();
              }, 100);
            }}
            className="p-2 text-base-ink hover:text-focal-accent transition-colors duration-200 rounded focus-visible:ring-2 focus-visible:ring-focal-accent"
            aria-label="Open search panel"
          >
            <Search className="h-[18px] w-[18px] stroke-[1.5]" />
          </button>

          {/* Profile Dropdown Panel */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => (token ? setProfileOpen(!profileOpen) : navigate('/login'))}
              className="p-2 text-base-ink hover:text-focal-accent transition-colors duration-200 rounded focus-visible:ring-2 focus-visible:ring-focal-accent"
              aria-expanded={profileOpen}
              aria-controls="profile-menu-navigation"
              aria-label="Account options"
            >
              <User className="h-[18px] w-[18px] stroke-[1.5]" />
            </button>

            <AnimatePresence>
              {profileOpen && token && (
                <motion.nav
                  id="profile-menu-navigation"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="absolute right-0 mt-2 w-52 origin-top-right border border-base-ink/10 bg-base-alabaster p-1.5 shadow-lg rounded-md"
                  aria-label="Profile Quick Navigation"
                >
                  <ul className="flex flex-col gap-0.5">
                    <li>
                      <button
                        onClick={() => {
                          navigate('/profile');
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs tracking-wider text-base-ink hover:bg-surface-light rounded-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-focal-accent"
                      >
                        <User className="h-4 w-4 stroke-[1.5]" />
                        MY PROFILE
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => {
                          navigate('/orders');
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs tracking-wider text-base-ink hover:bg-surface-light rounded-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-focal-accent"
                      >
                        <Package className="h-4 w-4 stroke-[1.5]" />
                        ORDERS
                      </button>
                    </li>

                    {/* Admin Panel link moved inside the profile dropdown (renders only when authenticated) */}
                    {adminUrl && (
                      <li>
                        <a
                          href={adminUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setProfileOpen(false)}
                          className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs tracking-wider text-base-ink hover:bg-surface-light rounded-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-focal-accent"
                          aria-label="Admin Panel (opens in a new tab)"
                        >
                          <Package className="h-4 w-4 stroke-[1.5]" />
                          ADMIN PANEL
                        </a>
                      </li>
                    )}

                    <li className="my-1 border-t border-base-ink/10" aria-hidden="true" />
                    
                    <li>
                      <button
                        onClick={logout}
                        className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs tracking-wider text-red-600 hover:bg-red-50 rounded-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-focal-accent"
                      >
                        <LogOut className="h-4 w-4 stroke-[1.5]" />
                        LOGOUT
                      </button>
                    </li>
                  </ul>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>

          {/* Cart Trigger */}
          <Link
            to="/cart"
            className="relative p-2 text-base-ink hover:text-focal-accent transition-colors duration-200 rounded focus-visible:ring-2 focus-visible:ring-focal-accent"
            aria-label={`View shopping cart, ${cartCount} items`}
          >
            <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="absolute bottom-1 right-1 flex h-4 min-w-[16px] items-center justify-center bg-focal-accent px-1 text-[8px] font-mono text-base-ink font-bold rounded-full"
                  aria-hidden="true"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 text-base-ink hover:text-focal-accent transition-colors duration-200 md:hidden rounded focus-visible:ring-2 focus-visible:ring-focal-accent"
            aria-expanded={mobileMenuOpen}
            aria-label="Open navigation drawer"
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>
      </div>

      {/* Render Mobile Navigation Portal Drawer */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        adminUrl={adminUrl}
      />
    </header>
  );
}
