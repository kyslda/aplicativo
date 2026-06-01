import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Link, useLocation } from 'wouter';
import { CheckCircle2, QrCode, CreditCard, Receipt } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useStore();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  // Simple state for demo, ignoring strict validation to save space
  const [formData, setFormData] = useState({
    name: '', email: '', cpf: '', phone: '',
    cep: '', address: '', city: '', state: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const shippingCost = cartTotal > 200 ? 0 : 25.90;
  const finalTotal = cartTotal + shippingCost;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep((s) => (s + 1) as 1 | 2 | 3);
  };

  const handlePlaceOrder = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      clearCart();
      setIsSubmitting(false);
      setStep(4 as any); // Success step
    }, 1500);
  };

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="min-h-screen pt-32 pb-16 flex flex-col items-center text-center px-4">
        <h1 className="text-2xl font-black uppercase tracking-widest mb-4">Cart is empty</h1>
        <p className="text-muted-foreground mb-8">Cannot proceed to checkout without items.</p>
        <Button asChild className="rounded-none"><Link href="/shop">Go to Shop</Link></Button>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="min-h-screen pt-32 pb-16 flex flex-col items-center text-center px-4">
        <CheckCircle2 size={64} className="text-green-500 mb-6" />
        <h1 className="text-3xl font-black uppercase tracking-widest mb-4">Order Confirmed</h1>
        <p className="text-muted-foreground mb-2">Thank you for your purchase.</p>
        <p className="text-sm font-bold mb-8">Order #OBS-{Math.floor(Math.random() * 100000)}</p>
        <Button asChild className="rounded-none uppercase tracking-widest"><Link href="/shop">Continue Shopping</Link></Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <h1 className="text-3xl font-black uppercase tracking-widest mb-8">Checkout</h1>
        
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 relative before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 before:right-0 before:h-0.5 before:bg-border before:-z-10">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex flex-col items-center bg-background px-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${step >= s ? 'border-foreground bg-foreground text-background' : 'border-border bg-background text-muted-foreground'}`}>
                {s}
              </div>
              <span className={`text-[10px] uppercase tracking-widest mt-2 font-bold ${step >= s ? 'text-foreground' : 'text-muted-foreground'}`}>
                {s === 1 ? 'Shipping' : s === 2 ? 'Payment' : 'Review'}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3">
            {step === 1 && (
              <form onSubmit={handleNextStep} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-bold uppercase tracking-widest mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Full Name</Label><Input required name="name" value={formData.name} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                  <div className="space-y-2"><Label>Email</Label><Input required type="email" name="email" value={formData.email} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                  <div className="space-y-2"><Label>CPF</Label><Input required name="cpf" value={formData.cpf} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                  <div className="space-y-2"><Label>Phone</Label><Input required name="phone" value={formData.phone} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                  <div className="space-y-2 md:col-span-2"><Label>Address</Label><Input required name="address" value={formData.address} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                  <div className="space-y-2"><Label>City</Label><Input required name="city" value={formData.city} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                  <div className="space-y-2"><Label>State</Label><Input required name="state" value={formData.state} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                  <div className="space-y-2"><Label>CEP</Label><Input required name="cep" value={formData.cep} onChange={handleChange} className="rounded-none bg-muted/20" /></div>
                </div>
                <Button type="submit" className="w-full rounded-none h-12 uppercase tracking-widest font-bold mt-4">Continue to Payment</Button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleNextStep} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-bold uppercase tracking-widest mb-4">Payment Method</h2>
                
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="gap-4">
                  <div className={`border p-4 flex items-start gap-4 cursor-pointer transition-colors ${paymentMethod === 'credit_card' ? 'border-foreground bg-muted/10' : 'border-border'}`} onClick={() => setPaymentMethod('credit_card')}>
                    <RadioGroupItem value="credit_card" id="credit_card" className="mt-1" />
                    <div className="flex-1">
                      <Label htmlFor="credit_card" className="font-bold flex items-center gap-2 cursor-pointer uppercase tracking-wider mb-2"><CreditCard size={16}/> Cartão de Crédito</Label>
                      {paymentMethod === 'credit_card' && (
                        <div className="space-y-4 mt-4 animate-in fade-in">
                          <Input placeholder="Card Number" className="rounded-none bg-background" />
                          <div className="grid grid-cols-2 gap-4">
                            <Input placeholder="MM/YY" className="rounded-none bg-background" />
                            <Input placeholder="CVV" className="rounded-none bg-background" />
                          </div>
                          <Input placeholder="Name on Card" className="rounded-none bg-background" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className={`border p-4 flex items-start gap-4 cursor-pointer transition-colors ${paymentMethod === 'pix' ? 'border-foreground bg-muted/10' : 'border-border'}`} onClick={() => setPaymentMethod('pix')}>
                    <RadioGroupItem value="pix" id="pix" className="mt-1" />
                    <div className="flex-1">
                      <Label htmlFor="pix" className="font-bold flex items-center gap-2 cursor-pointer uppercase tracking-wider"><QrCode size={16}/> Pix</Label>
                      {paymentMethod === 'pix' && <p className="text-sm text-muted-foreground mt-2">Um código QR será gerado na próxima etapa.</p>}
                    </div>
                  </div>

                  <div className={`border p-4 flex items-start gap-4 cursor-pointer transition-colors ${paymentMethod === 'boleto' ? 'border-foreground bg-muted/10' : 'border-border'}`} onClick={() => setPaymentMethod('boleto')}>
                    <RadioGroupItem value="boleto" id="boleto" className="mt-1" />
                    <div className="flex-1">
                      <Label htmlFor="boleto" className="font-bold flex items-center gap-2 cursor-pointer uppercase tracking-wider"><Receipt size={16}/> Boleto Bancário</Label>
                      {paymentMethod === 'boleto' && <p className="text-sm text-muted-foreground mt-2">O boleto será enviado para seu email após a confirmação.</p>}
                    </div>
                  </div>
                </RadioGroup>

                <div className="flex gap-4 mt-8">
                  <Button type="button" variant="outline" onClick={() => setStep(1)} className="rounded-none h-12 uppercase tracking-widest font-bold">Back</Button>
                  <Button type="submit" className="flex-1 rounded-none h-12 uppercase tracking-widest font-bold">Review Order</Button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-bold uppercase tracking-widest mb-4">Review Your Order</h2>
                
                <div className="border border-border p-6 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-muted-foreground">Shipping To</h3>
                    <p className="text-sm">{formData.name}</p>
                    <p className="text-sm">{formData.address}, {formData.city} - {formData.state}</p>
                    <p className="text-sm">{formData.cep}</p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-muted-foreground">Payment Method</h3>
                    <p className="text-sm uppercase">{paymentMethod.replace('_', ' ')}</p>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <Button type="button" variant="outline" onClick={() => setStep(2)} className="rounded-none h-12 uppercase tracking-widest font-bold" disabled={isSubmitting}>Back</Button>
                  <Button onClick={handlePlaceOrder} className="flex-1 rounded-none h-12 uppercase tracking-widest font-bold" disabled={isSubmitting}>
                    {isSubmitting ? 'Processing...' : 'Place Order'}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:w-1/3">
            <div className="glass p-6 border border-border/50 sticky top-24">
              <h2 className="text-sm font-black uppercase tracking-widest mb-6">Order Details</h2>
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 text-sm">
                    <img src={item.product.image} alt="" className="w-16 h-20 object-cover bg-muted" />
                    <div className="flex-1">
                      <p className="font-bold line-clamp-1">{item.product.name}</p>
                      <p className="text-muted-foreground text-xs">Qty: {item.quantity} | Size: {item.size}</p>
                      <p className="font-bold mt-1">R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="mb-4 bg-border/50" />
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shippingCost === 0 ? 'Free' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}</span></div>
              </div>
              <Separator className="mb-4 bg-border/50" />
              <div className="flex justify-between items-end">
                <span className="font-bold uppercase tracking-widest">Total</span>
                <span className="text-xl font-black">R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
