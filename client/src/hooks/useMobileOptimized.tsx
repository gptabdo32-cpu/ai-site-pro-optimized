import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
  isTouchDevice: boolean;
  devicePixelRatio: number;
}

/**
 * Advanced mobile detection hook with device information
 * Optimized for performance with memoization
 */
export function useDeviceInfo(): DeviceInfo {
  const [deviceInfo, setDeviceInfo] = React.useState<DeviceInfo>(() => {
    if (typeof window === "undefined") {
      return {
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        width: 1024,
        height: 768,
        orientation: "landscape",
        isTouchDevice: false,
        devicePixelRatio: 1,
      };
    }

    return getDeviceInfo();
  });

  React.useEffect(() => {
    const handleResize = () => {
      setDeviceInfo(getDeviceInfo());
    };

    const handleOrientationChange = () => {
      // Debounce orientation change
      setTimeout(() => {
        setDeviceInfo(getDeviceInfo());
      }, 100);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleOrientationChange);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
    };
  }, []);

  return deviceInfo;
}

function getDeviceInfo(): DeviceInfo {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const isMobile = width < MOBILE_BREAKPOINT;
  const isTablet = width >= MOBILE_BREAKPOINT && width < TABLET_BREAKPOINT;
  const isDesktop = width >= TABLET_BREAKPOINT;
  const orientation = height > width ? "portrait" : "landscape";
  const isTouchDevice = () => {
    return (
      typeof window !== "undefined" &&
      (navigator.maxTouchPoints > 0 ||
        (navigator as any).msMaxTouchPoints > 0 ||
        ("ontouchstart" in window))
    );
  };

  return {
    isMobile,
    isTablet,
    isDesktop,
    width,
    height,
    orientation,
    isTouchDevice: isTouchDevice(),
    devicePixelRatio: window.devicePixelRatio || 1,
  };
}

/**
 * Backward compatible hook for existing code
 */
export function useIsMobile() {
  const { isMobile } = useDeviceInfo();
  return isMobile;
}

/**
 * Hook to detect if device has low performance
 */
export function useIsLowPerformanceDevice(): boolean {
  const [isLowPerformance, setIsLowPerformance] = React.useState(false);

  React.useEffect(() => {
    // Check for low performance indicators
    const cores = (navigator as any).hardwareConcurrency || 1;
    const memory = (navigator as any).deviceMemory || 4;
    const connection = (navigator as any).connection?.effectiveType || "4g";

    const isLowPerf =
      cores <= 2 || memory <= 2 || connection === "slow-2g" || connection === "2g";
    setIsLowPerformance(isLowPerf);
  }, []);

  return isLowPerformance;
}
