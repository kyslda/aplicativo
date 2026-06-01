import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { products } from '@/data/products';
import { motion, AnimatePresence } from 'framer-motion';

const announcements = [
  'Frete grátis acima de R$ 200',
  'Cupom de estreia: OBSIDIAN10 · 10% OFF na primeira compra',
  'Novidades toda semana · Siga-nos no Instagram',
];

export function Header() {
  const [location] = useLocation();
  const { cartCount, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setAnnouncementVisible(y < 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setAnnouncementIdx(i => (i + 1) % announcements.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setSearchQuery('');
    }
    return () => { document.body.style.overflow = ''; };
  }, [searchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const searchResults = searchQuery.length > 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 8)
    : [];

  const navLinkClass = (active: boolean) => cn(
    'relative text-sm uppercase tracking-widest font-medium transition-colors duration-200',
    active ? 'text-foreground' : 'text-foreground/50 hover:text-foreground/80',
    'after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[1.5px] after:bg-foreground after:scale-x-0 after:transition-transform after:duration-200',
    active && 'after:scale-x-100'
  );

  return (
    <>
      {/* Announcement Bar */}
      <AnimatePresence>
        {announcementVisible && (
          <motion.div
            initial={{ height: 36, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-foreground text-background overflow-hidden"
          >
            <div className="h-9 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={announcementIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="text-xs uppercase tracking-widest font-medium text-center px-4"
                >
                  {announcements[announcementIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header
        className={cn(
          'fixed left-0 right-0 z-40 transition-all duration-300 border-b border-transparent',
          announcementVisible ? 'top-9' : 'top-0',
          scrolled
            ? 'bg-background/90 backdrop-blur-md border-border py-3 shadow-sm'
            : 'bg-transparent py-5'
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">

            {/* Mobile Menu */}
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
                      <Link href="/" className="text-2xl font-black tracking-[0.2em]">OBSIDIAN</Link>
                    </div>
                    <div className="flex-1 overflow-auto py-6 px-4 flex flex-col gap-1">
                      {[
                        { href: '/', label: 'Home' },
                        { href: '/shop', label: 'Shop' },
                        { href: '/wishlist', label: 'Wishlist' },
                        { href: '/account', label: 'Conta' },
                        { href: '/cart', label: 'Carrinho' },
                      ].map(({ href, label }) => (
                        <Link key={href} href={href} className="text-lg font-medium p-3 hover:bg-muted rounded-sm transition-colors">
                          {label}
                        </Link>
                      ))}
                      <Link href="/shop?sale=true" className="text-lg font-medium p-3 hover:bg-muted rounded-sm transition-colors flex items-center gap-2">
                        Sale
                        <span className="w-2 h-2 rounded-full bg-destructive animate-pulse inline-block" />
                      </Link>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Logo */}
            <div className="flex-1 md:flex-none text-center md:text-left">
              <Link href="/" className="text-xl md:text-2xl font-black tracking-[0.25em] uppercase">
                OBSIDIAN
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center justify-center gap-10 flex-1">
              <Link href="/" className={navLinkClass(location === '/')}>Home</Link>
              <Link href="/shop" className={navLinkClass(location.startsWith('/shop') && !location.includes('sale'))}>Shop</Link>
              <Link href="/shop?sale=true" className="relative text-sm uppercase tracking-widest font-medium text-foreground/80 hover:text-foreground transition-colors flex items-center gap-1.5">
                Sale
                <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
              </Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4 md:gap-5 justify-end flex-1 md:flex-none">
              <button
                onClick={() => setSearchOpen(true)}
                className="text-foreground hover:text-foreground/70 transition-colors hidden sm:block"
                data-testid="btn-search"
              >
                <Search size={20} />
              </button>
              <Link href="/wishlist" className="text-foreground hover:text-foreground/70 transition-colors relative" data-testid="link-wishlist">
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-[9px] bg-foreground text-background border-none pointer-events-none">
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
                  <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-[9px] bg-foreground text-background border-none pointer-events-none">
                    {cartCount}
                  </Badge>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-background/97 backdrop-blur-xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Buscar</span>
              <button onClick={() => setSearchOpen(false)} className="text-foreground hover:text-foreground/70 transition-colors" data-testid="btn-search-close">
                <X size={22} />
              </button>
            </div>
            <div className="px-6 py-6">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="O que você procura?"
                className="w-full bg-transparent text-3xl md:text-5xl font-light text-foreground placeholder-foreground/20 outline-none border-b border-border pb-4"
                data-testid="input-search"
              />
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {searchQuery.length > 1 && searchResults.length === 0 && (
                <p className="text-muted-foreground text-sm uppercase tracking-widest">Nenhum resultado encontrado.</p>
              )}
              {searchResults.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {searchResults.map(p => (
                    <Link
                      key={p.id}
                      href={`/shop/${p.id}`}
                      onClick={() => setSearchOpen(false)}
                      className="group block"
                      data-testid={`search-result-${p.id}`}
                    >
                      <div className="aspect-[3/4] bg-muted overflow-hidden mb-2">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <p className="text-xs font-medium uppercase tracking-wider line-clamp-1">{p.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">R$ {p.price.toFixed(2).replace('.', ',')}</p>
                    </Link>
                  ))}
                </div>
              )}
              {searchQuery.length <= 1 && (
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Categorias</p>
                  {['Feminino', 'Masculino', 'Acessórios', 'Joias', 'Calçados'].map((cat, i) => (
                    <Link
                      key={cat}
                      href={`/shop?category=${['women','men','accessories','jewelry','shoes'][i]}`}
                      onClick={() => setSearchOpen(false)}
                      className="block text-2xl font-light text-foreground/60 hover:text-foreground transition-colors py-1"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
