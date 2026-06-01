import React from 'react';
import { useStore } from '@/store/useStore';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-16 flex flex-col items-center justify-center px-4">
        <Heart size={64} className="text-muted-foreground/30 mb-6" />
        <h1 className="text-2xl font-black uppercase tracking-widest mb-4">Your wishlist is empty</h1>
        <p className="text-muted-foreground mb-8 text-center">Save items you love to view them later.</p>
        <Button asChild size="lg" className="rounded-none uppercase tracking-widest font-bold">
          <Link href="/shop">Explore Collection</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-widest mb-2">Wishlist</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">{wishlistedProducts.length} Items</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlistedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
