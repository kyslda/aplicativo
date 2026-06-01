import React from 'react';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const featured = products.slice(0, 4);
  const newArrivals = products.filter(p => p.badge === 'new' || p.badge === 'trending').slice(0, 8);
  const sale = products.filter(p => p.badge === 'sale').slice(0, 4);

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=2000&q=80" 
          alt="Hero background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-9xl font-black tracking-[0.25em] text-white uppercase mb-6"
          >
            Obsidian
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-white/80 font-light tracking-widest uppercase mb-10"
          >
            Wear the Void
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button asChild size="lg" className="bg-white text-black hover:bg-white/90 rounded-none uppercase tracking-widest font-bold">
              <Link href="/shop">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 rounded-none uppercase tracking-widest font-bold glass">
              <Link href="/shop?sort=new">New Arrivals</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 px-4 md:px-6 max-w-[1600px] mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-black uppercase tracking-widest">Featured</h2>
          <Link href="/shop" className="text-sm uppercase tracking-widest font-bold flex items-center gap-2 hover:text-white/70 transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-[1600px] mx-auto w-full px-4 md:px-6">
          <h2 className="text-3xl font-black uppercase tracking-widest mb-12 text-center">New Arrivals</h2>
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
            {newArrivals.map((product) => (
              <div key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Section */}
      <section className="py-24 px-4 md:px-6 max-w-[1600px] mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-black uppercase tracking-widest text-destructive">Sale</h2>
          <Link href="/shop?sale=true" className="text-sm uppercase tracking-widest font-bold flex items-center gap-2 hover:text-white/70 transition-colors">
            Shop Sale <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {sale.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
