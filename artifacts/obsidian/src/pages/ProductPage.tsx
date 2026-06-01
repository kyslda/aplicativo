import { useState } from 'react';
import { useRoute, Link } from 'wouter';
import { products } from '@/data/products';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Heart, Star, ChevronRight, Minus, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/components/ProductCard';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { motion, AnimatePresence } from 'framer-motion';

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <span key={star} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className="text-muted-foreground/30 fill-muted-foreground/30 absolute inset-0" />
            {(filled || half) && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: filled ? '100%' : '50%' }}>
                <Star size={size} className="text-foreground fill-foreground" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function ProductPage() {
  const [, params] = useRoute('/shop/:id');
  const productId = params?.id;
  const product = products.find(p => p.id === productId);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const { toast } = useToast();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">Produto não encontrado</p>
          <Link href="/shop" className="text-sm underline">Voltar à loja</Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 600);
      return;
    }
    if (!selectedColor) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    toast({
      title: 'Adicionado ao carrinho',
      description: (
        <div className="flex items-center gap-3 mt-1">
          <img src={product.image} alt={product.name} className="w-10 h-12 object-cover shrink-0" />
          <div>
            <p className="font-medium text-xs">{product.name}</p>
            <p className="text-muted-foreground text-xs">Tamanho {selectedSize} · {selectedColor.name}</p>
          </div>
        </div>
      ),
      action: (
        <ToastAction altText="Ver carrinho" asChild>
          <Link href="/cart" className="text-xs font-bold uppercase tracking-widest">
            Ver carrinho
          </Link>
        </ToastAction>
      ),
    });
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-wider mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <Link href={`/shop?category=${product.category}`} className="hover:text-foreground transition-colors capitalize">
            {product.category}
          </Link>
          <ChevronRight size={12} />
          <span className="text-foreground/60 line-clamp-1">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">

          {/* Gallery */}
          <div className="flex flex-col-reverse lg:flex-row gap-3 lg:w-3/5">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible lg:w-20 shrink-0 hide-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "w-16 h-20 lg:w-full lg:h-24 shrink-0 overflow-hidden border-2 transition-all duration-200",
                    selectedImage === idx ? "border-foreground" : "border-transparent opacity-50 hover:opacity-80"
                  )}
                  data-testid={`btn-thumbnail-${idx}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div
              className="flex-1 aspect-[3/4] bg-muted relative overflow-hidden cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {discount && (
                <span className="absolute top-3 left-3 bg-destructive text-white text-xs font-bold px-2 py-0.5 uppercase tracking-widest">
                  -{discount}%
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="lg:w-2/5 flex flex-col">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">{product.subcategory}</p>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-wider mb-3 leading-tight">{product.name}</h1>

            <div className="flex items-center gap-3 mb-5">
              <StarRating rating={product.rating} size={14} />
              <span className="text-xs text-muted-foreground">{product.rating.toFixed(1)} · {product.reviews} avaliações</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-black">R$ {product.price.toFixed(2).replace('.', ',')}</span>
              {product.originalPrice && (
                <span className="text-base text-muted-foreground line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
              )}
              {discount && (
                <span className="text-xs text-destructive font-bold uppercase tracking-wider">-{discount}%</span>
              )}
            </div>

            {/* Shipping hint */}
            <p className={cn(
              "text-xs mb-6 uppercase tracking-wider",
              product.price > 200 ? "text-green-400" : "text-muted-foreground"
            )}>
              {product.price > 200 ? "Frete grátis neste pedido" : `Faltam R$ ${(200 - product.price).toFixed(2).replace('.', ',')} para frete grátis`}
            </p>

            {/* Color */}
            <div className="mb-5">
              <p className="text-xs uppercase tracking-widest font-bold mb-3">Cor: <span className="font-normal text-muted-foreground">{selectedColor?.name}</span></p>
              <div className="flex gap-2.5">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 ring-2 ring-offset-2 ring-offset-background transition-all duration-200",
                      selectedColor?.name === color.name ? "ring-foreground border-transparent" : "ring-transparent border-border/40"
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    data-testid={`btn-color-${color.name}`}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-7">
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs uppercase tracking-widest font-bold">Tamanho</p>
                <button className="text-xs text-muted-foreground underline hover:text-foreground transition-colors">Guia de tamanhos</button>
              </div>
              <motion.div
                animate={sizeError ? { x: [-6, 6, -5, 5, 0] } : {}}
                transition={{ duration: 0.35 }}
                className="flex flex-wrap gap-2"
              >
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={cn(
                      "min-w-[44px] h-11 px-3 flex items-center justify-center border text-xs font-bold transition-all duration-200",
                      selectedSize === size
                        ? "border-foreground bg-foreground text-background"
                        : sizeError
                          ? "border-destructive/60 text-muted-foreground hover:border-foreground/50"
                          : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                    )}
                    data-testid={`btn-size-${size}`}
                  >
                    {size}
                  </button>
                ))}
              </motion.div>
              {sizeError && (
                <p className="text-destructive text-xs mt-2 uppercase tracking-wider">Selecione um tamanho</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <div className="flex border border-border h-12 w-28 shrink-0">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="flex-1 flex items-center justify-center hover:bg-muted transition-colors"
                  data-testid="btn-qty-minus"
                >
                  <Minus size={14} />
                </button>
                <div className="flex-1 flex items-center justify-center font-bold text-sm">{quantity}</div>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="flex-1 flex items-center justify-center hover:bg-muted transition-colors"
                  data-testid="btn-qty-plus"
                >
                  <Plus size={14} />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 h-12 rounded-none uppercase tracking-widest font-bold text-xs"
                data-testid="btn-add-to-cart"
              >
                {product.inStock ? 'Adicionar ao Carrinho' : 'Indisponível'}
              </Button>

              <Button
                onClick={() => toggleWishlist(product.id)}
                variant="outline"
                className="h-12 w-12 shrink-0 rounded-none border-border hover:bg-muted"
                data-testid="btn-wishlist"
              >
                <Heart size={18} className={inWishlist ? "fill-foreground" : ""} />
              </Button>
            </div>

            {/* Description & Accordion */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">{product.description}</p>

            <Accordion type="single" collapsible className="border-t border-border/50">
              <AccordionItem value="details" className="border-b border-border/50">
                <AccordionTrigger className="text-xs uppercase tracking-widest font-bold py-4 hover:no-underline">
                  Composição & Cuidados
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4 space-y-1.5">
                  <p>100% materiais premium selecionados</p>
                  <p>Lavar a seco ou à mão em água fria</p>
                  <p>Não usar alvejante · Secar à sombra</p>
                  <p>Passar a ferro em temperatura baixa</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping" className="border-b-0">
                <AccordionTrigger className="text-xs uppercase tracking-widest font-bold py-4 hover:no-underline">
                  Envio & Devoluções
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4 space-y-1.5">
                  <p>Frete grátis em pedidos acima de R$ 200</p>
                  <p>Entrega em 3–7 dias úteis</p>
                  <p>Devoluções aceitas em até 30 dias</p>
                  <p>Produto em perfeitas condições e etiqueta original</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-border/30">
            <h2 className="text-xl font-black uppercase tracking-widest mb-8 text-center">Você também pode gostar</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-3xl p-0 bg-black border-0 rounded-none">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-10 text-white/70 hover:text-white bg-black/50 rounded-full p-1.5 transition-colors"
          >
            <X size={18} />
          </button>
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="w-full max-h-[85vh] object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
