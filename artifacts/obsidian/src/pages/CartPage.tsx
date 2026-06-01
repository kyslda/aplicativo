import React, { useState } from 'react';
import { Link } from 'wouter';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useStore();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [freeShipping, setFreeShipping] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.toUpperCase() === 'OBSIDIAN10') {
      setDiscount(cartTotal * 0.1);
    } else if (coupon.toUpperCase() === 'FRETE0') {
      setFreeShipping(true);
    } else {
      alert("Cupom inválido");
    }
  };

  const shippingCost = freeShipping || cartTotal > 200 ? 0 : 25.90;
  const finalTotal = cartTotal - discount + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-16 flex flex-col items-center justify-center px-4">
        <ShoppingBag size={64} className="text-muted-foreground/30 mb-6" />
        <h1 className="text-2xl font-black uppercase tracking-widest mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8 text-center">Looks like you haven't added anything yet.</p>
        <Button asChild size="lg" className="rounded-none uppercase tracking-widest font-bold">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h1 className="text-3xl font-black uppercase tracking-widest mb-10">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-6">
            <div className="hidden md:grid grid-cols-12 text-xs font-bold uppercase tracking-widest text-muted-foreground pb-4 border-b border-border">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {cart.map((item) => (
              <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-4 border-b border-border/50">
                
                <div className="col-span-1 md:col-span-6 flex gap-4">
                  <div className="w-24 h-32 bg-muted shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <Link href={`/shop/${item.productId}`} className="font-bold uppercase tracking-wider hover:underline text-sm line-clamp-2">
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-1">Size: {item.size}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">Color:</span>
                      <div className="w-3 h-3 rounded-full border border-border" style={{ backgroundColor: item.color.hex }} />
                    </div>
                    {/* Mobile Price & Controls */}
                    <div className="md:hidden flex items-center justify-between mt-4">
                      <span className="font-bold text-sm">R$ {item.product.price.toFixed(2).replace('.', ',')}</span>
                      <div className="flex items-center border border-border rounded-none h-8 w-24">
                        <button onClick={() => updateQuantity(item.productId, item.size, item.color.name, item.quantity - 1)} className="w-8 flex items-center justify-center">-</button>
                        <div className="flex-1 text-center text-xs font-bold">{item.quantity}</div>
                        <button onClick={() => updateQuantity(item.productId, item.size, item.color.name, item.quantity + 1)} className="w-8 flex items-center justify-center">+</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden md:block col-span-2 text-center font-bold text-sm">
                  R$ {item.product.price.toFixed(2).replace('.', ',')}
                </div>

                <div className="hidden md:flex col-span-2 justify-center">
                  <div className="flex border border-border rounded-none h-10 w-28">
                    <button onClick={() => updateQuantity(item.productId, item.size, item.color.name, item.quantity - 1)} className="w-8 flex items-center justify-center hover:bg-muted">-</button>
                    <div className="flex-1 flex items-center justify-center font-bold text-sm">{item.quantity}</div>
                    <button onClick={() => updateQuantity(item.productId, item.size, item.color.name, item.quantity + 1)} className="w-8 flex items-center justify-center hover:bg-muted">+</button>
                  </div>
                </div>

                <div className="hidden md:flex col-span-2 justify-end items-center gap-4">
                  <span className="font-bold text-sm">
                    R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                  </span>
                  <button 
                    onClick={() => removeFromCart(item.productId, item.size, item.color.name)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                {/* Mobile remove */}
                <div className="md:hidden flex justify-end">
                   <button 
                    onClick={() => removeFromCart(item.productId, item.size, item.color.name)}
                    className="text-xs text-muted-foreground flex items-center gap-1 uppercase tracking-widest hover:text-destructive"
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:w-1/3">
            <div className="glass p-6 md:p-8 rounded-none border border-border/50 sticky top-24">
              <h2 className="text-lg font-black uppercase tracking-widest mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground uppercase tracking-widest text-xs">Subtotal</span>
                  <span className="font-bold">R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-destructive">
                    <span className="uppercase tracking-widest text-xs">Discount</span>
                    <span className="font-bold">- R$ {discount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground uppercase tracking-widest text-xs">Shipping</span>
                  <span className="font-bold">{shippingCost === 0 ? 'Free' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}</span>
                </div>
              </div>

              <Separator className="mb-6 bg-border/50" />

              <div className="flex justify-between items-end mb-8">
                <span className="text-muted-foreground uppercase tracking-widest text-sm font-bold">Total</span>
                <span className="text-2xl font-black">R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
              </div>

              <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-8">
                <Input 
                  placeholder="Promo code" 
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="rounded-none bg-background/50"
                />
                <Button type="submit" variant="secondary" className="rounded-none uppercase tracking-widest text-xs font-bold">
                  Apply
                </Button>
              </form>

              <Button asChild className="w-full h-14 rounded-none uppercase tracking-widest font-bold text-sm">
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
