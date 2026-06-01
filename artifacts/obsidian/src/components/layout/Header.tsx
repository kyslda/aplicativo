import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Header() {
  const [location] = useLocation();
  const { cartCount, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled 
          ? "bg-background/80 backdrop-blur-md border-border py-3 shadow-sm" 
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <button className="p-2 -ml-2 text-foreground" data-testid="btn-mobile-menu">
                  <Menu size={24} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px] border-r-border bg-background p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-border">
                    <Link href="/" className="text-2xl font-black tracking-[0.2em] font-sans">
                      OBSIDIAN
                    </Link>
                  </div>
                  <div className="flex-1 overflow-auto py-6 px-4 flex flex-col gap-4">
                    <Link href="/" className="text-lg font-medium p-2 hover:bg-muted rounded-md transition-colors">Home</Link>
                    <Link href="/shop" className="text-lg font-medium p-2 hover:bg-muted rounded-md transition-colors">Shop</Link>
                    <Link href="/shop?sale=true" className="text-lg font-medium p-2 text-destructive hover:bg-muted rounded-md transition-colors">Sale</Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <div className="flex-1 md:flex-none text-center md:text-left">
            <Link href="/" className="text-xl md:text-2xl font-black tracking-[0.25em] font-sans uppercase">
              OBSIDIAN
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center justify-center gap-8 flex-1">
            <Link href="/" className={cn("text-sm uppercase tracking-widest font-medium transition-colors hover:text-white/70", location === '/' ? 'text-white' : 'text-white/50')}>
              Home
            </Link>
            <Link href="/shop" className={cn("text-sm uppercase tracking-widest font-medium transition-colors hover:text-white/70", location.startsWith('/shop') && !location.includes('sale') ? 'text-white' : 'text-white/50')}>
              Shop
            </Link>
            <Link href="/shop?sale=true" className="text-sm uppercase tracking-widest font-medium text-destructive transition-colors hover:text-destructive/70">
              Sale
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4 md:gap-6 justify-end flex-1 md:flex-none">
            <button className="text-foreground hover:text-foreground/70 transition-colors hidden sm:block" data-testid="btn-search">
              <Search size={20} />
            </button>
            <Link href="/wishlist" className="text-foreground hover:text-foreground/70 transition-colors relative" data-testid="link-wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-[9px] bg-white text-black border-none pointer-events-none">
                  {wishlist.length}
                </Badge>
              )}
            </Link>
            <Link href="/account" className="text-foreground hover:text-foreground/70 transition-colors hidden sm:block" data-testid="link-account">
              <User size={20} />
            </Link>
            <Link href="/cart" className="text-foreground hover:text-foreground/70 transition-colors relative" data-testid="link-cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-[9px] bg-white text-black border-none pointer-events-none">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
