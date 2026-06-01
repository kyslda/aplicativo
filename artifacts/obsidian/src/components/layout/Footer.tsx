import { Link } from 'wouter';
import { Instagram, Twitter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="relative bg-zinc-950 border-t border-white/5 pt-16 pb-8">
      {/* Gradient border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-black tracking-[0.25em] block mb-4">OBSIDIAN</Link>
            <p className="text-sm text-white/40 mb-6 leading-relaxed">
              Loja de moda premium e lifestyle. Impossibly clean, effortlessly dark.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Instagram size={16} />, href: '#', label: 'Instagram' },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  ),
                  href: '#',
                  label: 'TikTok'
                },
                { icon: <Twitter size={16} />, href: '#', label: 'Pinterest' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-5 text-white/60">Loja</h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: '/shop', label: 'Todos os produtos' },
                { href: '/shop?category=women', label: 'Feminino' },
                { href: '/shop?category=men', label: 'Masculino' },
                { href: '/shop?category=accessories', label: 'Acessórios' },
                { href: '/shop?category=jewelry', label: 'Joias' },
                { href: '/shop?sale=true', label: 'Promoções' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/40 hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-5 text-white/60">Suporte</h4>
            <ul className="flex flex-col gap-3">
              {['FAQ', 'Política de Envio', 'Trocas & Devoluções', 'Guia de Tamanhos', 'Fale Conosco'].map(label => (
                <li key={label}>
                  <a href="#" className="text-sm text-white/40 hover:text-white transition-colors duration-200">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-5 text-white/60">Newsletter</h4>
            <p className="text-sm text-white/40 mb-4 leading-relaxed">
              Receba novidades e ofertas exclusivas.
            </p>
            {subscribed ? (
              <p className="text-sm text-white/60 uppercase tracking-widest">Inscrição confirmada!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-0">
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="bg-white/5 border-white/10 rounded-none focus-visible:ring-0 focus-visible:border-white/30 text-white placeholder:text-white/25 text-sm"
                  data-testid="input-newsletter"
                />
                <Button
                  type="submit"
                  className="rounded-none bg-white text-black hover:bg-white/90 uppercase tracking-widest text-xs font-bold px-4 shrink-0"
                  data-testid="btn-newsletter-subscribe"
                >
                  OK
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/25">&copy; {new Date().getFullYear()} Obsidian. Todos os direitos reservados.</p>

          {/* Payment badges */}
          <div className="flex items-center gap-2">
            {['Visa', 'Mastercard', 'Pix', 'Boleto', 'Amex'].map(m => (
              <span key={m} className="px-2 py-1 border border-white/10 text-[10px] text-white/30 uppercase tracking-widest font-medium">
                {m}
              </span>
            ))}
          </div>

          <div className="flex gap-5">
            {['Privacidade', 'Termos'].map(label => (
              <a key={label} href="#" className="text-xs text-white/25 hover:text-white/50 transition-colors">{label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
