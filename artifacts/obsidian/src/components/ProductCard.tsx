import React from 'react';
import { Product } from '@/types';
import { Link } from 'wouter';
import { Heart } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.sizes.length > 0 && product.colors.length > 0) {
      addToCart(product, product.sizes[0], product.colors[0], 1);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <Link href={`/shop/${product.id}`} className="group block relative h-full">
      <div className="glass rounded-lg overflow-hidden h-full flex flex-col transition-all duration-300 hover:glass-card relative">
        
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.badge && (
              <Badge variant={product.badge === 'sale' ? 'destructive' : 'secondary'} className="uppercase tracking-widest text-[10px] font-bold">
                {product.badge}
              </Badge>
            )}
            {!product.inStock && (
              <Badge variant="outline" className="uppercase tracking-widest text-[10px] font-bold bg-background/80 backdrop-blur-md">
                Esgotado
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <button 
            onClick={handleWishlist}
            className="absolute top-3 right-3 p-2 rounded-full bg-background/20 backdrop-blur-md border border-white/10 text-white hover:bg-background/40 transition-colors z-10"
            data-testid={`btn-wishlist-${product.id}`}
          >
            <Heart size={18} className={inWishlist ? "fill-white" : ""} />
          </button>

          {/* Quick Add Button */}
          <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <Button 
              onClick={handleQuickAdd}
              className="w-full bg-white text-black hover:bg-gray-200 uppercase tracking-widest text-xs font-bold"
              disabled={!product.inStock}
              data-testid={`btn-quick-add-${product.id}`}
            >
              {product.inStock ? 'Adicionar' : 'Indisponível'}
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {product.category}
            </p>
            <h3 className="font-medium text-sm leading-snug line-clamp-2 mb-2 text-foreground">
              {product.name}
            </h3>
          </div>
          
          <div className="flex items-center gap-2 mt-auto">
            <span className="font-bold">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
