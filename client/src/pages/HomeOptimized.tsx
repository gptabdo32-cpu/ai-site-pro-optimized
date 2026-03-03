import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Code2, Palette, Sparkles, Rocket } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useDeviceInfo, useIsLowPerformanceDevice } from "@/hooks/useMobileOptimized";

// Lazy load heavy components
const FloatingCards = ({ isLowPerf }: { isLowPerf: boolean }) => {
  if (isLowPerf) return null; // Skip on low performance devices

  return (
    <div className="absolute inset-0 flex items-center justify-center perspective hidden lg:flex">
      {/* Main Card */}
      <div className="relative w-full max-w-sm">
        {/* Card 1 - Top Right */}
        <div className="absolute -top-12 -right-12 w-48 h-48 tech-card p-4 transform rotate-12 hover:rotate-6 transition-transform duration-300">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-neon-cyan" />
              <span className="text-sm font-tech text-neon-cyan">CODE_GEN</span>
            </div>
            <div className="text-xs font-mono text-muted-foreground space-y-1">
              <div>&gt; npm install @ai/builder</div>
              <div>&gt; <span className="text-neon-green">SUCCESS</span></div>
            </div>
          </div>
        </div>

        {/* Card 2 - Bottom Left */}
        <div className="absolute -bottom-12 -left-12 w-48 h-48 tech-card p-4 transform -rotate-12 hover:-rotate-6 transition-transform duration-300">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-neon-purple" />
              <span className="text-sm font-tech text-neon-purple">DESIGN_MODE</span>
            </div>
            <div className="h-12 bg-gradient-to-r from-neon-cyan to-neon-purple rounded opacity-50" />
            <div className="text-xs text-muted-foreground">Unlimited colors & styles</div>
          </div>
        </div>

        {/* Center Card */}
        <div className="relative w-full tech-card p-6 shadow-2xl border-2 border-neon-cyan/50">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-tech text-neon-cyan">LIVE_PREVIEW</span>
              <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-tech-border rounded w-full" />
              <div className="h-2 bg-tech-border rounded w-4/5" />
              <div className="h-2 bg-tech-border rounded w-3/5" />
            </div>
            <div className="flex gap-2 pt-4">
              <div className="flex-1 h-8 bg-gradient-to-r from-neon-cyan/20 to-transparent rounded" />
              <div className="flex-1 h-8 bg-gradient-to-r from-neon-purple/20 to-transparent rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Memoized feature card component
const FeatureCard = ({ icon: Icon, title, description, color, hoverColor }: any) => (
  <div className={`tech-card group hover:${hoverColor} transition-all duration-300`}>
    <div className="flex items-start gap-4">
      <div className={`p-3 rounded-lg bg-${color}/10 group-hover:bg-${color}/20 transition`}>
        <Icon className={`w-6 h-6 text-${color}`} />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  </div>
);

const features = [
  {
    icon: Zap,
    title: "AI-Powered Builder",
    description: "Describe your vision and watch AI create your website in seconds",
    color: "neon-cyan",
    hoverColor: "border-neon-cyan/50",
  },
  {
    icon: Palette,
    title: "Visual Editor",
    description: "Drag and drop components to customize your design perfectly",
    color: "neon-purple",
    hoverColor: "border-neon-purple/50",
  },
  {
    icon: Rocket,
    title: "One-Click Deploy",
    description: "Launch your website instantly with automatic hosting and SSL",
    color: "neon-pink",
    hoverColor: "border-neon-pink/50",
  },
  {
    icon: Code2,
    title: "Clean Code Export",
    description: "Export production-ready code for full control and customization",
    color: "neon-green",
    hoverColor: "border-neon-green/50",
  },
  {
    icon: Sparkles,
    title: "Template Library",
    description: "Choose from hundreds of professionally designed templates",
    color: "neon-blue",
    hoverColor: "border-neon-blue/50",
  },
  {
    icon: Zap,
    title: "SEO Optimized",
    description: "Built-in SEO tools to help your website rank higher",
    color: "neon-orange",
    hoverColor: "border-neon-orange/50",
  },
];

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  const { isMobile, isTablet } = useDeviceInfo();
  const isLowPerf = useIsLowPerformanceDevice();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reduce animations on low performance devices
  const animationClass = isLowPerf ? "" : "transition-all";

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero Section - Optimized for Mobile */}
      <section className="relative min-h-screen flex items-center justify-center py-16 sm:py-20 px-4 sm:px-6 md:px-8">
        {/* Background Grid Pattern - Disabled on mobile for performance */}
        {!isMobile && <div className="absolute inset-0 grid-bg opacity-20" />}
        
        {/* Gradient Orbs - Disabled on low performance devices */}
        {!isLowPerf && (
          <>
            <div className="absolute top-20 right-10 w-72 h-72 bg-neon-cyan opacity-5 rounded-full blur-3xl hidden md:block" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-neon-purple opacity-5 rounded-full blur-3xl hidden md:block" />
          </>
        )}

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content - Text */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5">
                  <Sparkles className="w-4 h-4 text-neon-cyan flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-tech text-neon-cyan">AI-POWERED CREATION</span>
                </div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="text-white">Build</span>
                <br />
                <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
                  Websites
                </span>
                <br />
                <span className="text-white">Instantly</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md">
                Transform your ideas into stunning websites with our AI-powered builder. No coding required. Pure creativity.
              </p>
            </div>

            {/* CTA Buttons - Responsive Layout */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              {isAuthenticated ? (
                <>
                  <Link href="/builder">
                    <Button className="btn-neon-cyan px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-bold group w-full sm:w-auto">
                      Start Building
                      <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-2 group-hover:translate-x-1 transition" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-bold border-neon-purple text-neon-purple hover:bg-neon-purple/10 w-full sm:w-auto"
                    onClick={logout}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <a href={getLoginUrl()} className="w-full sm:w-auto">
                    <Button className="btn-neon-cyan px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-bold group w-full">
                      Get Started Free
                      <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-2 group-hover:translate-x-1 transition" />
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-bold border-neon-purple text-neon-purple hover:bg-neon-purple/10 w-full sm:w-auto"
                  >
                    Watch Demo
                  </Button>
                </>
              )}
            </div>

            {/* Stats - Responsive Grid */}
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 pt-6 sm:pt-8 border-t border-tech-border">
              <div>
                <div className="text-xl sm:text-2xl font-black text-neon-cyan">10K+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Websites Created</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-neon-purple">99.9%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-neon-pink">24/7</div>
                <div className="text-xs sm:text-sm text-muted-foreground">AI Support</div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Element - Hidden on mobile */}
          <div className="relative h-96 lg:h-full min-h-96 flex items-center justify-center">
            <FloatingCards isLowPerf={isLowPerf} />
          </div>
        </div>
      </section>

      {/* Features Section - Optimized for Mobile */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
              <span className="text-white">Powerful</span>
              <br />
              <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
              Everything you need to create professional websites without any technical knowledge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Error Code Easter Egg - Hidden on mobile for space */}
      {!isMobile && (
        <div className="fixed bottom-4 right-4 text-xs font-tech text-neon-pink/50 pointer-events-none">
          &gt; SYSTEM_STATUS: <span className="text-neon-green">OPERATIONAL</span>
        </div>
      )}
    </div>
  );
}
