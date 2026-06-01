import React, { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ShopPage() {
  const [searchParams] = useState(new URLSearchParams(window.location.search));
  const defaultCategory = searchParams.get('category');
  const defaultSale = searchParams.get('sale') === 'true';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(defaultCategory ? [defaultCategory] : []);
  const [onlySale, setOnlySale] = useState(defaultSale);
  const [sortBy, setSortBy] = useState('newest');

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

    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        result = [...result].sort((a, b) => b.reviews - a.reviews);
        break;
      case 'newest':
      default:
        // Already sort of random/default in the mock data, but we can prioritize 'new' badge
        result = [...result].sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
        break;
    }

    return result;
  }, [searchQuery, selectedCategories, onlySale, sortBy]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const categories = [
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'jewelry', label: 'Jewelry' },
    { id: 'shoes', label: 'Shoes' }
  ];

  const FiltersContent = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-bold uppercase tracking-widest text-sm mb-4">Categories</h3>
        <div className="space-y-3">
          {categories.map(c => (
            <div key={c.id} className="flex items-center space-x-2">
              <Checkbox 
                id={`cat-${c.id}`} 
                checked={selectedCategories.includes(c.id)}
                onCheckedChange={() => toggleCategory(c.id)}
              />
              <label htmlFor={`cat-${c.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {c.label}
              </label>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-bold uppercase tracking-widest text-sm mb-4">Promotions</h3>
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="sale-only" 
            checked={onlySale}
            onCheckedChange={(checked) => setOnlySale(checked as boolean)}
          />
          <label htmlFor="sale-only" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Sale Items Only
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <h1 className="text-3xl font-black uppercase tracking-widest">Collection</h1>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <Input 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-muted/50 border-border rounded-none"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[180px] rounded-none">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>

              {/* Mobile Filter Trigger */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="md:hidden rounded-none px-3" data-testid="btn-mobile-filters">
                    <SlidersHorizontal size={16} />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle className="uppercase tracking-widest text-left">Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8">
                    <FiltersContent />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters */}
          <aside className="hidden md:block w-64 shrink-0">
            <div className="sticky top-24">
              <FiltersContent />
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="mb-4 text-sm text-muted-foreground uppercase tracking-wider">
              {filteredProducts.length} Results
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center border border-dashed border-border rounded-lg bg-muted/10">
                <p className="text-lg text-muted-foreground uppercase tracking-widest">No products found matching your criteria.</p>
                <Button 
                  variant="link" 
                  onClick={() => { setSearchQuery(''); setSelectedCategories([]); setOnlySale(false); }}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </main>
        </div>

      </div>
    </div>
  );
}
