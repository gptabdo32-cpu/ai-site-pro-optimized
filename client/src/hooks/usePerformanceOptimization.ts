import { useEffect, useRef, useCallback } from 'react';

/**
 * Hook to optimize image loading with lazy loading and responsive images
 */
export function useImageOptimization() {
  useEffect(() => {
    // Implement lazy loading for images
    if ('IntersectionObserver' in window) {
      const imageElements = document.querySelectorAll('img[data-src]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            img.src = img.dataset.src || '';
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });

      imageElements.forEach((img) => imageObserver.observe(img));

      return () => {
        imageElements.forEach((img) => imageObserver.unobserve(img));
      };
    }
  }, []);
}

/**
 * Hook to debounce resize events for better performance
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Hook to detect if user prefers reduced motion
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

/**
 * Hook to implement request idle callback for non-critical tasks
 */
export function useIdleCallback(callback: () => void, options?: IdleRequestOptions) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(() => {
        callbackRef.current();
      }, options);

      return () => cancelIdleCallback(id);
    } else {
      // Fallback for browsers that don't support requestIdleCallback
      const timeoutId = setTimeout(() => {
        callbackRef.current();
      }, 2000);

      return () => clearTimeout(timeoutId);
    }
  }, [options]);
}

/**
 * Hook to implement virtual scrolling for large lists
 */
export function useVirtualScroll(
  itemCount: number,
  itemHeight: number,
  containerHeight: number
) {
  const [visibleRange, setVisibleRange] = React.useState({ start: 0, end: 10 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;

    const scrollTop = containerRef.current.scrollTop;
    const start = Math.floor(scrollTop / itemHeight);
    const end = Math.ceil((scrollTop + containerHeight) / itemHeight);

    setVisibleRange({ start, end: Math.min(end, itemCount) });
  }, [itemHeight, containerHeight, itemCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return {
    visibleRange,
    containerRef,
    offsetY: visibleRange.start * itemHeight,
  };
}

/**
 * Hook to implement request animation frame for smooth animations
 */
export function useAnimationFrame(callback: (deltaTime: number) => void) {
  const animationIdRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const animate = useCallback((currentTime: number) => {
    if (lastTimeRef.current === 0) {
      lastTimeRef.current = currentTime;
    }

    const deltaTime = currentTime - lastTimeRef.current;
    callback(deltaTime);
    lastTimeRef.current = currentTime;

    animationIdRef.current = requestAnimationFrame(animate);
  }, [callback]);

  useEffect(() => {
    animationIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationIdRef.current !== undefined) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [animate]);
}

/**
 * Hook to implement web worker for heavy computations
 */
export function useWebWorker<T, R>(
  workerFunction: (data: T) => R,
  initialData?: T
) {
  const [result, setResult] = React.useState<R | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    // Create a blob URL for the worker
    const workerCode = `
      self.onmessage = function(event) {
        const result = (${workerFunction.toString()})(event.data);
        self.postMessage(result);
      }
    `;

    const blob = new Blob([workerCode], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);

    workerRef.current = new Worker(workerUrl);

    workerRef.current.onmessage = (event) => {
      setResult(event.data);
      setLoading(false);
    };

    workerRef.current.onerror = (error) => {
      setError(error as Error);
      setLoading(false);
    };

    return () => {
      workerRef.current?.terminate();
      URL.revokeObjectURL(workerUrl);
    };
  }, [workerFunction]);

  const run = useCallback((data: T) => {
    setLoading(true);
    setError(null);
    workerRef.current?.postMessage(data);
  }, []);

  return { result, loading, error, run };
}

// Add missing React import
import * as React from 'react';
