import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap, Settings, LogOut } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { useState } from "react";

interface HeaderProps {
  onMenuToggle?: (open: boolean) => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    const newState = !mobileMenuOpen;
    setMobileMenuOpen(newState);
    onMenuToggle?.(newState);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-tech-border/50 backdrop-blur-md bg-background/80">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple group-hover:shadow-lg transition-all duration-300">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                AI Builder
              </span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Home
              </a>
            </Link>
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#templates" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Templates
            </a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20">
                  <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <span className="text-xs font-tech text-neon-cyan">{user?.name || 'User'}</span>
                </div>
                <div className="hidden md:flex items-center gap-2">
                  <Link href="/builder">
                    <Button className="btn-neon-cyan px-4 py-2 text-sm font-bold">
                      Builder
                    </Button>
                  </Link>
                  <Link href="/settings">
                    <Button variant="ghost" size="icon" className="hover:bg-neon-purple/10">
                      <Settings className="w-5 h-5 text-neon-purple" />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={logout}
                    className="hover:bg-neon-pink/10"
                  >
                    <LogOut className="w-5 h-5 text-neon-pink" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <a href={getLoginUrl()}>
                  <Button className="btn-neon-cyan px-6 py-2 text-sm font-bold">
                    Get Started
                  </Button>
                </a>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 hover:bg-tech-card rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-neon-cyan" />
              ) : (
                <Menu className="w-6 h-6 text-neon-cyan" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-tech-border/50 py-4 space-y-3">
            <Link href="/">
              <a className="block px-4 py-2 rounded-lg hover:bg-tech-card transition-colors text-sm font-medium">
                Home
              </a>
            </Link>
            <a href="#features" className="block px-4 py-2 rounded-lg hover:bg-tech-card transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#templates" className="block px-4 py-2 rounded-lg hover:bg-tech-card transition-colors text-sm font-medium">
              Templates
            </a>
            <a href="#pricing" className="block px-4 py-2 rounded-lg hover:bg-tech-card transition-colors text-sm font-medium">
              Pricing
            </a>
            {isAuthenticated ? (
              <>
                <Link href="/builder">
                  <a className="block px-4 py-2 rounded-lg hover:bg-tech-card transition-colors text-sm font-medium">
                    Builder
                  </a>
                </Link>
                <Link href="/settings">
                  <a className="block px-4 py-2 rounded-lg hover:bg-tech-card transition-colors text-sm font-medium">
                    Settings
                  </a>
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-tech-card transition-colors text-sm font-medium text-neon-pink"
                >
                  Logout
                </button>
              </>
            ) : (
              <a href={getLoginUrl()} className="block">
                <Button className="w-full btn-neon-cyan text-sm font-bold">
                  Get Started
                </Button>
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
