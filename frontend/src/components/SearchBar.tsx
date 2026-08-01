import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useShop } from '../hooks/useShop';
import Input from './ui/Input';

export default function SearchBar() {
  const { search, setSearch, showSearch, setShowSearch } = useShop();
  const [visible, setVisible] = useState<boolean>(false);
  const location = useLocation();

  // Search toggle visibility check — only visible on collection list page
  useEffect(() => {
    if (location.pathname.includes('/collection')) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  if (!showSearch || !visible) return null;

  return (
    <div
      className="border-b border-base-ink/10 bg-surface-light/40 py-4 px-4 flex items-center justify-center gap-3 animate-fade-in"
      role="search"
      aria-label="Product Search"
    >
      <div className="relative w-full max-w-lg">
        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search collections..."
          className="pl-10 pr-4 py-2 bg-base-alabaster text-xs"
          aria-label="Search term input"
        />
        <Search
          className="absolute left-3.5 top-2.5 h-3.5 w-3.5 text-muted-ink stroke-[1.5]"
          aria-hidden="true"
        />
      </div>

      <button
        type="button"
        onClick={() => setShowSearch(false)}
        className="p-1.5 text-muted-ink hover:text-base-ink rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent"
        aria-label="Close search bar"
      >
        <X className="h-4 w-4 stroke-[1.8]" />
      </button>
    </div>
  );
}
