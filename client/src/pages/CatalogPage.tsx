import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FilterSidebar from "@/components/FilterSidebar";
import ProductGrid from "@/components/ProductGrid";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal, Loader2 } from "lucide-react";
import { useState, useMemo } from "react";
import { useRoute } from "wouter";
import type { Product } from "@shared/schema";

export default function CatalogPage() {
  const [, params] = useRoute("/catalog/:category");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const category = params?.category || 'all';

  const { data: allProducts = [], isLoading, isError } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const products = category === 'all' 
    ? allProducts 
    : allProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());

  const { data: cartItems = [] } = useQuery<any[]>({
    queryKey: ["/api/cart"],
  });

  const sortedProducts = useMemo(() => {
    const productsList = products.map(p => ({
      id: p.id,
      name: p.name,
      price: parseFloat(p.price),
      image: p.images[0] || "https://via.placeholder.com/400",
      stock: p.stock,
      category: p.category,
    }));

    switch (sortBy) {
      case "price-low":
        return [...productsList].sort((a, b) => a.price - b.price);
      case "price-high":
        return [...productsList].sort((a, b) => b.price - a.price);
      case "newest":
        return [...productsList].reverse();
      default:
        return productsList;
    }
  }, [products, sortBy]);

  const categoryTitle = category === 'all' ? 'All Sarees' : `${category.charAt(0).toUpperCase() + category.slice(1)} Sarees`;

  const handleAddToCart = (productId: string) => {
    console.log('Added to cart:', productId);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <Header cartItemCount={cartItems.length} />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2" data-testid="text-catalog-title">
            {categoryTitle}
          </h1>
          <p className="text-muted-foreground" data-testid="text-product-count">
            {sortedProducts.length} products
          </p>
        </div>

        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <Button
            variant="outline"
            className="lg:hidden"
            onClick={() => setShowFilters(!showFilters)}
            data-testid="button-toggle-filters"
          >
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
          </Button>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select value={sortBy} onValueChange={handleSortChange}>
              <SelectTrigger className="w-48" data-testid="select-sort">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <FilterSidebar onFilterChange={(filters) => console.log('Filters:', filters)} />
          </aside>

          <div className="flex-1">
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : isError ? (
              <div className="text-center py-12 text-destructive">
                Failed to load products. Please try again later.
              </div>
            ) : sortedProducts.length > 0 ? (
              <ProductGrid products={sortedProducts} onAddToCart={handleAddToCart} />
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No products found in this category
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
