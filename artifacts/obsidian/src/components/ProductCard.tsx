import { Product } from '@/types';
import { Link } from 'wouter';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <span key={star} className="relative inline-block w-3 h-3">
            <Star size={12} className="text-muted-foreground/30 fill-muted-foreground/30 absolute inset-0" />
            {(filled || half) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: filled ? '100%' : '50%' }}
              >
                <Star size={12} className="text-foreground fill-foreground" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function ProductCard({ product, compact }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.inStock && product.sizes.length > 0 && product.colors.length > 0) {
      addToCart(product, product.sizes[0], product.colors[0], 1);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <Link href={`/shop/${product.id}`} className="group block relative h-full" data-testid={`card-product-${product.id}`}>
      <div className="rounded-none overflow-hidden h-full flex flex-col bg-card border border-border/40 hover:border-border transition-all duration-300 hover:shadow-lg hover:shadow-black/20">

        {/* Image */}
        <div className={cn("relative overflow-hidden bg-muted", compact ? "aspect-square" : "aspect-[3/4]")}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
            {product.badge && (
              <span className={cn(
                "px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest",
                product.badge === 'sale' ? 'bg-destructive text-white' :
                product.badge === 'new' ? 'bg-foreground text-background' :
                product.badge === 'trending' ? 'bg-foreground/80 text-background' :
                'bg-foreground/60 text-background'
              )}>
                {product.badge === 'sale' ? 'Sale' : product.badge === 'new' ? 'Novo' : product.badge === 'trending' ? 'Em alta' : 'Limited'}
              </span>
            )}
            {discount && discount > 0 && (
              <span className="bg-destructive text-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest">
                -{discount}%
              </span>
            )}
            {!product.inStock && (
              <span className="bg-background/80 backdrop-blur-sm text-foreground px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest border border-border/40">
                Esgotado
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={cn(
              "absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-sm border z-10 transition-all duration-200",
              inWishlist
                ? "bg-foreground text-background border-foreground"
                : "bg-background/20 text-white border-white/20 hover:bg-background/40"
            )}
            data-testid={`btn-wishlist-${product.id}`}
          >
            <Heart size={15} className={inWishlist ? "fill-background" : ""} />
          </button>

          {/* Quick Add */}
          {!compact && (
            <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out z-10">
              <button
                onClick={handleQuickAdd}
                disabled={!product.inStock}
                className={cn(
                  "w-full py-3 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors duration-200",
                  product.inStock
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                )}
                data-testid={`btn-quick-add-${product.id}`}
              >
                <ShoppingBag size={13} />
                {product.inStock ? 'Adicionar' : 'Indisponível'}
              </button>
            </div>
          )}
        </div>

        {/* Info */}
        <div className={cn("flex flex-col flex-grow", compact ? "p-2.5" : "p-3.5")}>
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1 w-fit">
            {product.category}
          </span>
          <h3 className={cn("font-medium leading-snug line-clamp-2 text-foreground", compact ? "text-xs mb-1.5" : "text-sm mb-2")}>
            {product.name}
          </h3>

          <div className="mt-auto flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className={cn("font-bold", compact ? "text-xs" : "text-sm")}>
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                </span>
              )}
            </div>

            {!compact && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <StarRating rating={product.rating} />
                  <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
                </div>
                {product.colors.length > 0 && (
                  <div className="flex gap-1">
                    {product.colors.slice(0, 4).map(c => (
                      <span
                        key={c.name}
                        className="w-3 h-3 rounded-full border border-border/60 shrink-0"
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
