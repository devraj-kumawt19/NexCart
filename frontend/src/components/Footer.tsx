import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Instagram, Mail, Compass } from 'lucide-react';
import { assets } from '../assets/assets';

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-base-ink/10 pt-16 pb-8" aria-label="Global Footer">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 text-xs text-muted-ink">
        
        {/* Brand Column (6 cols on desktop) */}
        <div className="md:col-span-6 flex flex-col gap-4">
          <Link to="/" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded-sm">
            <img className="w-24 block" src={assets.buyora} alt="Buyora Brand Logo" />
          </Link>
          
          <p className="font-sans text-xs leading-relaxed max-w-md">
            Buyora is a premium capsule e-commerce platform combining minimalist aesthetics, structural fabric curation, and seamless transaction mechanics. 
          </p>
          
          <p className="font-sans text-[10px] uppercase tracking-wider font-semibold text-base-ink">
            Developed by Sk Asif Ahmed
          </p>
        </div>

        {/* Company navigation links column (3 cols on desktop) */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">
            Company
          </h4>
          <nav aria-label="Footer Company Links" className="flex flex-col gap-2.5 font-sans">
            <Link to="/" className="hover:text-base-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent rounded">
              Home
            </Link>
            <Link to="/about" className="hover:text-base-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent rounded">
              About Us
            </Link>
            <Link to="/collection" className="hover:text-base-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent rounded">
              Collections
            </Link>
            <Link to="/contact" className="hover:text-base-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent rounded">
              Support Desk
            </Link>
          </nav>
        </div>

        {/* Connect & Social column (3 cols on desktop) */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">
            Connect
          </h4>
          <div className="flex flex-col gap-3 font-sans">
            
            {/* Email */}
            <a
              href="mailto:skasifahmedofficial@gmail.com"
              className="flex items-center gap-2 hover:text-base-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent rounded"
            >
              <Mail className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Email Dev</span>
            </a>

            {/* GitHub */}
            <a
              href="https://www.github.com/Asiff07/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-base-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent rounded"
            >
              <Github className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>GitHub Profile</span>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/skasif_ahmed1/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-base-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent rounded"
            >
              <Instagram className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Instagram Page</span>
            </a>

          </div>
        </div>

      </div>

      {/* Footer Bottom copyright banner */}
      <div className="mt-12 pt-6 border-t border-base-ink/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-muted-ink/65 font-sans">
        <span>© 2026 Buyora. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <a href="#privacy" className="hover:text-base-ink transition-colors">Privacy Policy</a>
          <span>·</span>
          <a href="#terms" className="hover:text-base-ink transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
