import { useEffect } from 'react';

export function useScrollLock(lock: boolean) {
  useEffect(() => {
    if (!lock) return;

    // Capture the original overflow style of body
    const originalStyle = window.getComputedStyle(document.body).overflow;
    
    // Lock scrolling
    document.body.style.overflow = 'hidden';
    
    return () => {
      // Unlock/restore original styling on cleanup
      document.body.style.overflow = originalStyle;
    };
  }, [lock]);
}
