import { useEffect, useState, useCallback } from 'react';

type Theme = 'light' | 'dark' | 'auto';

interface ThemeConfig {
  theme: Theme;
  autoTime: {
    sunrise: string; // HH:mm
    sunset: string;  // HH:mm
  };
}

/**
 * Advanced theme management hook with auto-switching based on time
 */
export function useSmartTheme() {
  const [theme, setTheme] = useState<Theme>('auto');
  const [isDark, setIsDark] = useState(false);
  const [config, setConfig] = useState<ThemeConfig>({
    theme: 'auto',
    autoTime: {
      sunrise: '06:00',
      sunset: '18:00',
    },
  });

  // Load saved theme preference
  useEffect(() => {
    const saved = localStorage.getItem('theme-config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setConfig(parsed);
        setTheme(parsed.theme);
      } catch (error) {
        console.error('Failed to load theme config:', error);
      }
    }

    // Check system preference
    if (window.matchMedia) {
      const darkMode = window.matchMedia('(prefers-color-scheme: dark)');
      setIsDark(darkMode.matches);

      const handleChange = (e: MediaQueryListEvent) => {
        setIsDark(e.matches);
      };

      darkMode.addEventListener('change', handleChange);
      return () => darkMode.removeEventListener('change', handleChange);
    }
  }, []);

  // Apply theme to DOM
  useEffect(() => {
    let shouldBeDark = isDark;

    if (theme === 'auto') {
      // Auto-switch based on time
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentTime = hours * 60 + minutes;

      const [sunriseHours, sunriseMinutes] = config.autoTime.sunrise
        .split(':')
        .map(Number);
      const [sunsetHours, sunsetMinutes] = config.autoTime.sunset
        .split(':')
        .map(Number);

      const sunriseTime = sunriseHours * 60 + sunriseMinutes;
      const sunsetTime = sunsetHours * 60 + sunsetMinutes;

      shouldBeDark = currentTime < sunriseTime || currentTime >= sunsetTime;
    } else {
      shouldBeDark = theme === 'dark';
    }

    // Apply theme
    const html = document.documentElement;
    if (shouldBeDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    setIsDark(shouldBeDark);
  }, [theme, config, isDark]);

  const changeTheme = useCallback((newTheme: Theme) => {
    setTheme(newTheme);
    const newConfig = { ...config, theme: newTheme };
    setConfig(newConfig);
    localStorage.setItem('theme-config', JSON.stringify(newConfig));
  }, [config]);

  const updateAutoTime = useCallback((sunrise: string, sunset: string) => {
    const newConfig = {
      ...config,
      autoTime: { sunrise, sunset },
    };
    setConfig(newConfig);
    localStorage.setItem('theme-config', JSON.stringify(newConfig));
  }, [config]);

  return {
    theme,
    isDark,
    changeTheme,
    updateAutoTime,
    config,
  };
}

/**
 * Hook to detect if user prefers dark mode
 */
export function usePrefersDarkMode(): boolean {
  const [prefersDark, setPrefersDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setPrefersDark(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersDark(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersDark;
}

/**
 * Hook to get current time for scheduling
 */
export function useCurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  return time;
}
