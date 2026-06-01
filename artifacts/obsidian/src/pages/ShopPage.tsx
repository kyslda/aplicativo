import { useState, useMemo } from 'react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, SlidersHorizontal, X, LayoutGrid, List } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Link } from 'wouter';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'women', label: 'Feminino' },
  { id: 'men', label: 'Masculino' },
  { id: 'accessories', label: 'Acessórios' },
  { id: 'jewelry', label: 'Joias' },
  { id: 'shoes', label: 'Calçados' },
];

const PAGE_SIZE = 16;

export default function ShopPage() {
  const params = new URLSearchParams(window.location.search);
  const defaultCategory = params.get('category');
  const defaultSale = params.get('sale') === 'true';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(defaultCategory ? [defaultCategory] : []);
  const [onlySale, setOnlySale] = useState(defaultSale);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);

  const allPrices = products.map(p => p.price);
  const globalMin = Math.floor(Math.min(...allPrices));
  const globalMax = Math.ceil(Math.max(...allPrices));

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (onlySale) {
      result = result.filter(p => p.badge === 'sale' || !!p.originalPrice);
    }

    result = result.filter(p => p.price >= minPrice && p.price <= maxPrice);

    switch (sortBy) {
      case 'price-low': result = [...result].sort((a, b) => a.price - b.price); break;
      case 'price-high': result = [...result].sort((a, b) => b.price - a.price); break;
      case 'rating': result = [...result].sort((a, b) => b.rating - a.rating); break;
      case 'popular': result = [...result].sort((a, b) => b.reviews - a.reviews); break;
      default: result = [...result].sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedCategories, onlySale, sortBy, minPrice, maxPrice]);

  const visibleProducts = filteredProducts.slice(0, page * PAGE_SIZE);
  const hasMore = visibleProducts.length < filteredProducts.length;

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
    setPage(1);
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setOnlySale(false);
    setSearchQuery('');
    setMinPrice(globalMin);
    setMaxPrice(globalMax);
    setPage(1);
  };

  const activeFilterCount =
    selectedCategories.length + (onlySale ? 1 : 0) + (minPrice > globalMin || maxPrice < globalMax ? 1 : 0);

  const FiltersContent = () => (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h3 className="font-bold uppercase tracking-widest text-xs">Filtros</h3>
        {activeFilterCount > 0 && (
          <button onClick={clearAll} className="text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider underline">
            Limpar tudo
          </button>
        )}
      </div>

      <div>
        <h4 className="font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-border/50">Categorias</h4>
        <div className="space-y-2.5">
          {categories.map(c => (
            <div key={c.id} className="flex items-center space-x-2.5">
              <Checkbox
                id={`cat-${c.id}`}
                checked={selectedCategories.includes(c.id)}
                onCheckedChange={() => toggleCategory(c.id)}
                data-testid={`filter-cat-${c.id}`}
              />
              <label htmlFor={`cat-${c.id}`} className="text-sm leading-none cursor-pointer select-none">
                {c.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-border/50">Faixa de Preço</h4>
        <div className="space-y-3">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>R$ {minPrice}</span>
            <span>R$ {maxPrice}</span>
          </div>
          <input
            type="range"
            min={globalMin}
            max={globalMax}
            value={minPrice}
            onChange={e => { setMinPrice(Number(e.target.value)); setPage(1); }}
            className="w-full accent-foreground"
            data-testid="filter-price-min"
          />
          <input
            type="range"
            min={globalMin}
            max={globalMax}
            value={maxPrice}
            onChange={e => { setMaxPrice(Number(e.target.value)); setPage(1); }}
            className="w-full accent-foreground"
            data-testid="filter-price-max"
          />
        </div>
      </div>

      <div>
        <h4 className="font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-border/50">Promoções</h4>
        <div className="flex items-center space-x-2.5">
          <Checkbox
            id="sale-only"
            checked={onlySale}
            onCheckedChange={checked => { setOnlySale(checked as boolean); setPage(1); }}
            data-testid="filter-sale"
          />
          <label htmlFor="sale-only" className="text-sm leading-none cursor-pointer select-none">Apenas em promoção</label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h1 className="text-3xl font-black uppercase tracking-widest">Coleção</h1>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
              <Input
                placeholder="Buscar produtos..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
                className="pl-9 bg-muted/40 border-border/60 rounded-none text-sm"
                data-testid="input-search-shop"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-muted-foreground uppercase tracking-widest hidden sm:inline whitespace-nowrap">Ordenar:</span>
              <Select value={sortBy} onValueChange={v => { setSortBy(v); setPage(1); }}>
                <SelectTrigger className="w-full sm:w-[170px] rounded-none text-xs" data-testid="select-sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Mais Recentes</SelectItem>
                  <SelectItem value="price-low">Menor Preço</SelectItem>
                  <SelectItem value="price-high">Maior Preço</SelectItem>
                  <SelectItem value="popular">Mais Populares</SelectItem>
                  <SelectItem value="rating">Melhor Avaliados</SelectItem>
                </SelectContent>
              </Select>

              {/* View toggle */}
              <div className="hidden md:flex border border-border/60 rounded-none overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn("p-2 transition-colors", viewMode === 'grid' ? "bg-foreground text-background" : "hover:bg-muted")}
                  data-testid="btn-view-grid"
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn("p-2 transition-colors", viewMode === 'list' ? "bg-foreground text-background" : "hover:bg-muted")}
                  data-testid="btn-view-list"
                >
                  <List size={14} />
                </button>
              </div>

              {/* Mobile filter */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="md:hidden rounded-none px-3 relative" data-testid="btn-mobile-filters">
                    <SlidersHorizontal size={14} />
                    {activeFilterCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-foreground text-background text-[9px] rounded-full flex items-center justify-center font-bold">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle className="uppercase tracking-widest text-left text-sm">Filtros</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6"><FiltersContent /></div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {selectedCategories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className="flex items-center gap-1.5 bg-foreground text-background px-3 py-1 text-xs uppercase tracking-wider font-medium"
              >
                {categories.find(c => c.id === cat)?.label}
                <X size={10} />
              </button>
            ))}
            {onlySale && (
              <button
                onClick={() => setOnlySale(false)}
                className="flex items-center gap-1.5 bg-destructive text-white px-3 py-1 text-xs uppercase tracking-wider font-medium"
              >
                Em promoção <X size={10} />
              </button>
            )}
            {(minPrice > globalMin || maxPrice < globalMax) && (
              <button
                onClick={() => { setMinPrice(globalMin); setMaxPrice(globalMax); }}
                className="flex items-center gap-1.5 bg-muted text-foreground px-3 py-1 text-xs uppercase tracking-wider font-medium border border-border/60"
              >
                R$ {minPrice}–{maxPrice} <X size={10} />
              </button>
            )}
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-56 shrink-0">
            <div className="sticky top-24">
              <FiltersContent />
            </div>
          </aside>

          {/* Products */}
          <main className="flex-1 min-w-0">
            <div className="mb-4 text-xs text-muted-foreground uppercase tracking-wider">
              {filteredProducts.length} resultado{filteredProducts.length !== 1 ? 's' : ''}
            </div>

            {filteredProducts.length > 0 ? (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {visibleProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {visibleProducts.map(product => (
                      <Link
                        key={product.id}
                        href={`/shop/${product.id}`}
                        className="flex gap-5 p-4 border border-border/40 hover:border-border bg-card transition-all duration-200 group"
                        data-testid={`list-product-${product.id}`}
                      >
                        <div className="w-24 h-32 shrink-0 bg-muted overflow-hidden">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="flex flex-col justify-center flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
                          <h3 className="font-medium text-sm mb-1 line-clamp-1">{product.name}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-sm">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                            {product.originalPrice && (
                              <span className="text-xs text-muted-foreground line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {hasMore && (
                  <div className="mt-12 text-center">
                    <Button
                      variant="outline"
                      onClick={() => setPage(p => p + 1)}
                      className="rounded-none uppercase tracking-widest text-xs font-bold px-10"
                      data-testid="btn-load-more"
                    >
                      Ver mais ({filteredProducts.length - visibleProducts.length} restantes)
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="py-24 text-center border border-dashed border-border/50">
                <Search size={40} className="text-muted-foreground/20 mx-auto mb-4" />
                <p className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Nenhum produto encontrado</p>
                <p className="text-xs text-muted-foreground/60 mb-6">Tente ajustar os filtros ou buscar por outro termo</p>
                <Button variant="outline" onClick={clearAll} className="rounded-none uppercase tracking-widest text-xs font-bold">
                  Limpar filtros
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
