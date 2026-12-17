import { useEffect } from 'react';

// Browsers drop background colours on paper, so dark-theme text would print unreadable
export const useLightPrint = (): void => {
  useEffect(() => {
    const { classList } = document.documentElement;
    let wasDark = false;
    const toLight = (): void => {
      wasDark = classList.contains('dark');
      if (wasDark) classList.replace('dark', 'light');
    };
    const restore = (): void => {
      if (wasDark) classList.replace('light', 'dark');
    };
    window.addEventListener('beforeprint', toLight);
    window.addEventListener('afterprint', restore);
    return () => {
      window.removeEventListener('beforeprint', toLight);
      window.removeEventListener('afterprint', restore);
    };
  }, []);
};
