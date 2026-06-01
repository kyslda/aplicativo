import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown } from 'lucide-react';

const heroImages = [
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=2000&q=80',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=2000&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000&q=80',
];

const categories = [
  { id: 'women', label: 'Feminino', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' },
  { id: 'men', label: 'Masculino', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80' },
  { id: 'accessories', label: 'Acessórios', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80' },
  { id: 'jewelry', label: 'Joias', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80' },
  { id: 'shoes', label: 'Calçados', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80' },
];

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const featured = products.slice(0, 4);
  const newArrivals = products.filter(p => p.badge === 'new' || p.badge === 'trending').slice(0, 8);
  const bestSellers = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 6);
  const sale = products.filter(p => p.badge === 'sale' || p.originalPrice).slice(0, 4);

  const nextSlide = useCallback(() => {
    setHeroIdx(i => (i + 1) % heroImages.length);
  }, []);

  useEffect(() => {
    const id = setInterval(nextSlide, 5000);
    return () => clearInterval(id);
  }, [nextSlide]);

  return (
    <div className="flex flex-col w-full min-h-screen">

      {/* Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={heroIdx}
            src={heroImages[heroIdx]}
            alt="Hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/50 z-10" />

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className="text-xs text-white/50 uppercase tracking-[0.35em] mb-6 font-light"
          >
            Coleção 2025
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-[0.2em] text-white uppercase mb-4 leading-none"
          >
            OBSIDIAN
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-base md:text-lg text-white/60 font-light tracking-[0.4em] uppercase mb-10"
          >
            Wear the Void
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
          >
            <Button asChild size="lg" className="bg-white text-black hover:bg-white/90 rounded-none uppercase tracking-widest font-bold px-10">
              <Link href="/shop">Explorar</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 rounded-none uppercase tracking-widest font-medium glass px-10">
              <Link href="/shop?sort=new">Novidades</Link>
            </Button>
          </motion.div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIdx(i)}
              className={`transition-all duration-300 rounded-full ${i === heroIdx ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/30'}`}
              data-testid={`btn-hero-slide-${i}`}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-1 text-white/30"
        >
          <span className="text-[10px] uppercase tracking-widest rotate-90 mb-2">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 md:px-6 max-w-[1600px] mx-auto w-full">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-2xl font-black uppercase tracking-widest">Categorias</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/shop?category=${cat.id}`}
                className="group block relative overflow-hidden aspect-[2/3] bg-muted"
                data-testid={`link-category-${cat.id}`}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-4 pb-6">
                  <span className="text-white font-black uppercase tracking-widest text-sm md:text-base group-hover:-translate-y-1 transition-transform duration-300">
                    {cat.label}
                  </span>
                  <span className="text-white/0 group-hover:text-white/60 text-xs uppercase tracking-widest transition-all duration-300 mt-1">
                    Ver todos
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="py-20 px-4 md:px-6 max-w-[1600px] mx-auto w-full">
        <div className="flex justify-between items-end mb-10 border-t border-border/30 pt-6">
          <h2 className="text-2xl font-black uppercase tracking-widest">Destaques</h2>
          <Link href="/shop" className="text-xs uppercase tracking-widest font-medium flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-[1600px] mx-auto w-full px-4 md:px-6">
          <div className="flex justify-between items-end mb-10 border-t border-border/30 pt-6">
            <h2 className="text-2xl font-black uppercase tracking-widest">Mais Vendidos</h2>
            <Link href="/shop?sort=popular" className="text-xs uppercase tracking-widest font-medium flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              Ver todos <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {bestSellers.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="relative"
              >
                <span className="absolute -top-1 -left-1 text-[4rem] font-black text-foreground/5 leading-none select-none z-0 pointer-events-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="relative z-10">
                  <ProductCard product={product} compact />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Banner */}
      <section className="relative py-28 px-4 overflow-hidden bg-foreground text-background">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-background/40 mb-6">Manifesto</p>
          <blockquote className="text-2xl md:text-4xl lg:text-5xl font-light leading-relaxed text-background/90">
            "Style is a way to say who you are<br className="hidden md:block" /> without having to speak."
          </blockquote>
          <p className="mt-8 text-xs uppercase tracking-widest text-background/30">— Rachel Zoe</p>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20">
        <div className="max-w-[1600px] mx-auto w-full px-4 md:px-6">
          <div className="flex justify-between items-end mb-10 border-t border-border/30 pt-6">
            <h2 className="text-2xl font-black uppercase tracking-widest">Novidades</h2>
            <Link href="/shop?sort=newest" className="text-xs uppercase tracking-widest font-medium flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              Ver todos <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex overflow-x-auto gap-5 pb-6 snap-x snap-mandatory hide-scrollbar">
            {newArrivals.map((product) => (
              <div key={product.id} className="min-w-[240px] md:min-w-[280px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sale */}
      {sale.length > 0 && (
        <section className="py-20 px-4 md:px-6 bg-muted/20">
          <div className="max-w-[1600px] mx-auto w-full">
            <div className="flex justify-between items-end mb-10 border-t border-border/30 pt-6">
              <h2 className="text-2xl font-black uppercase tracking-widest flex items-center gap-3">
                Promoções
                <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              </h2>
              <Link href="/shop?sale=true" className="text-xs uppercase tracking-widest font-medium flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                Ver promoções <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {sale.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.09 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
