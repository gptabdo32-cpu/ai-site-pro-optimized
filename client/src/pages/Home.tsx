import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Code2, Palette, Sparkles, Rocket } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { useEffect, useState } from "react";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero Section - Asymmetric Layout */}
      <section className="relative min-h-screen flex items-center justify-center py-20 px-4 md:px-8">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 grid-bg opacity-20" />
        
        {/* Gradient Orbs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-neon-cyan opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-neon-purple opacity-5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Text */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5">
                  <Sparkles className="w-4 h-4 text-neon-cyan" />
                  <span className="text-sm font-tech text-neon-cyan">AI-POWERED CREATION</span>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                <span className="text-white">Build</span>
                <br />
                <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
                  Websites
                </span>
                <br />
                <span className="text-white">Instantly</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md">
                Transform your ideas into stunning websites with our AI-powered builder. No coding required. Pure creativity.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {isAuthenticated ? (
                <>
                  <Link href="/builder">
                    <Button className="btn-neon-cyan px-8 py-6 text-lg font-bold group">
                      Start Building
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="px-8 py-6 text-lg font-bold border-neon-purple text-neon-purple hover:bg-neon-purple/10"
                    onClick={logout}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <a href={getLoginUrl()}>
                    <Button className="btn-neon-cyan px-8 py-6 text-lg font-bold group">
                      Get Started Free
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" />
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    className="px-8 py-6 text-lg font-bold border-neon-purple text-neon-purple hover:bg-neon-purple/10"
                  >
                    Watch Demo
                  </Button>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-tech-border">
              <div>
                <div className="text-2xl font-black text-neon-cyan">10K+</div>
                <div className="text-sm text-muted-foreground">Websites Created</div>
              </div>
              <div>
                <div className="text-2xl font-black text-neon-purple">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-black text-neon-pink">24/7</div>
                <div className="text-sm text-muted-foreground">AI Support</div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="relative h-96 lg:h-full min-h-96 flex items-center justify-center">
            {/* Floating Cards */}
            <div className="absolute inset-0 flex items-center justify-center perspective">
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
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-white">Powerful</span>
              <br />
              <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create professional websites without any technical knowledge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="tech-card group hover:border-neon-cyan/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-neon-cyan/10 group-hover:bg-neon-cyan/20 transition">
                  <Zap className="w-6 h-6 text-neon-cyan" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">AI-Powered Builder</h3>
                  <p className="text-sm text-muted-foreground">
                    Describe your vision and watch AI create your website in seconds
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="tech-card group hover:border-neon-purple/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-neon-purple/10 group-hover:bg-neon-purple/20 transition">
                  <Palette className="w-6 h-6 text-neon-purple" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">Visual Editor</h3>
                  <p className="text-sm text-muted-foreground">
                    Drag and drop components to customize your design perfectly
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="tech-card group hover:border-neon-pink/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-neon-pink/10 group-hover:bg-neon-pink/20 transition">
                  <Rocket className="w-6 h-6 text-neon-pink" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">One-Click Deploy</h3>
                  <p className="text-sm text-muted-foreground">
                    Launch your website instantly with automatic hosting and SSL
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="tech-card group hover:border-neon-green/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-neon-green/10 group-hover:bg-neon-green/20 transition">
                  <Code2 className="w-6 h-6 text-neon-green" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">Clean Code Export</h3>
                  <p className="text-sm text-muted-foreground">
                    Export production-ready code for full control and customization
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="tech-card group hover:border-neon-blue/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-neon-blue/10 group-hover:bg-neon-blue/20 transition">
                  <Sparkles className="w-6 h-6 text-neon-blue" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">Template Library</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose from hundreds of professionally designed templates
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="tech-card group hover:border-neon-orange/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-neon-orange/10 group-hover:bg-neon-orange/20 transition">
                  <Zap className="w-6 h-6 text-neon-orange" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">SEO Optimized</h3>
                  <p className="text-sm text-muted-foreground">
                    Built-in SEO tools to help your website rank higher
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Error Code Easter Egg */}
      <div className="fixed bottom-4 right-4 text-xs font-tech text-neon-pink/50 pointer-events-none">
        &gt; SYSTEM_STATUS: <span className="text-neon-green">OPERATIONAL</span>
      </div>
    </div>
  );
}
