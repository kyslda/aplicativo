import React, { useState } from 'react';
import { useRoute } from 'wouter';
import { products } from '@/data/products';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Heart, Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/components/ProductCard';

export default function ProductPage() {
  const [, params] = useRoute('/shop/:id');
  const productId = params?.id;
  const product = products.find(p => p.id === productId);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Product not found</div>;
  }

  const inWishlist = isInWishlist(product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Selecione um tamanho");
      return;
    }
    if (!selectedColor) return;
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        {/* Breadcrumb could go here */}

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Images */}
          <div className="flex flex-col-reverse lg:flex-row gap-4 lg:w-3/5">
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible lg:w-24 shrink-0 snap-x hide-scrollbar">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "w-20 h-24 lg:w-full lg:h-32 shrink-0 snap-start border-2 overflow-hidden",
                    selectedImage === idx ? "border-foreground" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 aspect-[3/4] bg-muted relative overflow-hidden">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:w-2/5 flex flex-col pt-4 lg:pt-0">
            <p className="text-sm text-muted-foreground uppercase tracking-widest mb-2">{product.category} / {product.subcategory}</p>
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-widest mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-primary">
                <Star size={16} className="fill-current" />
                <Star size={16} className="fill-current" />
                <Star size={16} className="fill-current" />
                <Star size={16} className="fill-current" />
                <StarHalf size={16} className="fill-current" />
              </div>
              <span className="text-sm text-muted-foreground">{product.reviews} reviews</span>
            </div>

            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl font-bold">R$ {product.price.toFixed(2).replace('.', ',')}</span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
              )}
            </div>

            {/* Colors */}
            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-widest font-bold mb-3">Color: {selectedColor?.name}</h3>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 ring-offset-2 ring-offset-background",
                      selectedColor?.name === color.name ? "ring-2 ring-foreground" : "border-border/20"
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs uppercase tracking-widest font-bold">Size</h3>
                <button className="text-xs underline text-muted-foreground">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-12 h-12 flex items-center justify-center border text-sm font-medium transition-colors rounded-none",
                      selectedSize === size 
                        ? "border-foreground bg-foreground text-background" 
                        : "border-border hover:border-foreground/50"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-10">
              <div className="flex border border-border rounded-none h-14 w-32 shrink-0">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 flex items-center justify-center hover:bg-muted">-</button>
                <div className="flex-1 flex items-center justify-center font-bold text-sm">{quantity}</div>
                <button onClick={() => setQuantity(quantity + 1)} className="w-10 flex items-center justify-center hover:bg-muted">+</button>
              </div>
              
              <Button 
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 h-14 rounded-none uppercase tracking-widest font-bold text-sm bg-foreground text-background hover:bg-foreground/90"
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>

              <Button 
                onClick={() => toggleWishlist(product.id)}
                variant="outline" 
                className="h-14 w-14 shrink-0 rounded-none border-border hover:bg-muted"
              >
                <Heart size={20} className={inWishlist ? "fill-foreground" : ""} />
              </Button>
            </div>

            <div className="prose dark:prose-invert max-w-none text-muted-foreground text-sm">
              <p>{product.description}</p>
              <ul className="mt-4 space-y-2">
                <li>Premium construction</li>
                <li>Designed in our studio</li>
                <li>Dry clean only</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <h2 className="text-2xl font-black uppercase tracking-widest mb-8 text-center">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
