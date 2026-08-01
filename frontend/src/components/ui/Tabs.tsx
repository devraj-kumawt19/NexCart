import React from 'react';
import { motion } from 'framer-motion';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  activeTabId: string;
  onChange: (id: string) => void;
  preserveState?: boolean;
  className?: string;
}

export default function Tabs({
  items,
  activeTabId,
  onChange,
  preserveState = false,
  className = '',
}: TabsProps) {
  // Arrow key navigation handler on tab headers list
  const handleKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const currentIndex = items.findIndex((item) => item.id === activeTabId);
    let nextIndex = currentIndex;

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        nextIndex = (currentIndex + 1) % items.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        nextIndex = (currentIndex - 1 + items.length) % items.length;
        break;
      case 'Home':
        e.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        nextIndex = items.length - 1;
        break;
      default:
        return;
    }

    const nextTab = items[nextIndex];
    if (nextTab) {
      onChange(nextTab.id);
      // Shift focus to the newly active tab button
      setTimeout(() => {
        document.getElementById(`tab-button-${nextTab.id}`)?.focus();
      }, 50);
    }
  };

  return (
    <div className={`flex flex-col gap-6 w-full ${className}`}>
      {/* Tab Navigation Headers */}
      <nav 
        className="flex border-b border-base-ink/10" 
        aria-label="Tabs Navigation"
      >
        <ul 
          className="flex gap-6 text-sm font-medium tracking-wide"
          role="tablist"
          onKeyDown={handleKeyDown}
        >
          {items.map((item) => {
            const isActive = item.id === activeTabId;
            return (
              <li key={item.id} className="relative py-3">
                <button
                  type="button"
                  id={`tab-button-${item.id}`}
                  onClick={() => onChange(item.id)}
                  className={`text-xs tracking-widest transition-colors duration-200 focus-visible:outline-none focus-visible:text-focal-accent ${
                    isActive ? 'text-base-ink font-semibold' : 'text-muted-ink hover:text-base-ink'
                  }`}
                  aria-selected={isActive}
                  role="tab"
                  aria-controls={`tab-panel-${item.id}`}
                  tabIndex={isActive ? 0 : -1} // Roving tabindex
                >
                  {item.label}
                </button>
                
                {/* Underline Slide Highlighter */}
                {isActive && (
                  <motion.div
                    layoutId="tabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-focal-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Tab Panel Content */}
      <div className="w-full">
        {items.map((item) => {
          const isActive = item.id === activeTabId;
          
          if (preserveState) {
            return (
              <div
                key={`panel-${item.id}`}
                id={`tab-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`tab-button-${item.id}`}
                className={`focus-visible:outline-none ${isActive ? 'block' : 'hidden'}`}
                tabIndex={isActive ? 0 : -1}
              >
                {item.content}
              </div>
            );
          }
          
          if (isActive) {
            return (
              <div
                key={`panel-${item.id}`}
                id={`tab-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`tab-button-${item.id}`}
                className="focus-visible:outline-none"
                tabIndex={0}
              >
                {item.content}
              </div>
            );
          }
          
          return null;
        })}
      </div>
    </div>
  );
}
