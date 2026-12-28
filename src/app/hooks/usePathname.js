import { useState, useEffect, useCallback } from 'react';

function normalizePath(rawPath) {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned || '/';
}

/**
 * Lightweight zero-dependency HTML5 History router for DeskCanvas SPA routes
 * ('/', '/app', '/privacy', '/terms'). Compatible with Vercel SPA rewrites.
 */
export function usePathname() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    if (typeof window === 'undefined') return;

    const [rawPath, hash] = to.split('#');
    const targetPath = normalizePath(rawPath || window.location.pathname);
    const fullUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (normalizePath(window.location.pathname) !== targetPath || hash) {
      if (options.replace) {
        window.history.replaceState({}, '', fullUrl);
      } else {
        window.history.pushState({}, '', fullUrl);
      }
    }

    setPathname(targetPath);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { pathname, navigate };
}
