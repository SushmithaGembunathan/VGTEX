import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FilterSidebar from "@/components/FilterSidebar";
import ProductGrid from "@/components/ProductGrid";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { useRoute } from "wouter";

//todo: remove mock functionality
import silkImage from "@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png";
import cottonImage from "@assets/generated_images/Cotton_saree_product_photo_6e7ba4eb.png";
import designerImage from "@assets/generated_images/Designer_saree_on_mannequin_1b87c901.png";
import handloomImage from "@assets/generated_images/Handloom_saree_product_shot_46cb88c5.png";
import banarsiImage from "@assets/generated_images/Banarasi_silk_saree_997c7f82.png";

export default function CatalogPage() {
  const [, params] = useRoute("/catalog/:category");
  const [cartCount, setCartCount] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const category = params?.category || 'all';

  //todo: remove mock functionality
  const allProducts = [
    { id: "1", name: "Peacock Blue Silk Saree with Golden Zari", price: 8999, image: silkImage, stock: 3, category: "Silk Sarees" },
    { id: "2", name: "Pink Cotton Saree with Floral Print", price: 3499, image: cottonImage, stock: 12, category: "Cotton Sarees" },
    { id: "3", name: "Emerald Designer Saree with Sequins", price: 15999, image: designerImage, stock: 0, category: "Designer Sarees" },
    { id: "4", name: "Coral Handloom Saree", price: 4999, image: handloomImage, stock: 8, category: "Handloom Sarees" },
    { id: "5", name: "Royal Purple Banarasi Silk", price: 12999, image: banarsiImage, stock: 5, category: "Silk Sarees" },
    { id: "6", name: "Traditional Gold Zari Silk", price: 9999, image: silkImage, stock: 6, category: "Silk Sarees" },
    { id: "7", name: "Pastel Cotton Daily Wear", price: 2999, image: cottonImage, stock: 15, category: "Cotton Sarees" },
    { id: "8", name: "Bridal Collection Designer", price: 25999, image: designerImage, stock: 2, category: "Designer Sarees" },
    { id: "9", name: "Handwoven Linen Blend", price: 5499, image: handloomImage, stock: 10, category: "Handloom Sarees" },
    { id: "10", name: "Luxury Silk with Embroidery", price: 18999, image: banarsiImage, stock: 4, category: "Silk Sarees" },
  ];

  const categoryTitle = category === 'all' ? 'All Sarees' : `${category.charAt(0).toUpperCase() + category.slice(1)} Sarees`;

  const handleAddToCart = (productId: string) => {
    setCartCount(prev => prev + 1);
    console.log('Added to cart:', productId);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    console.log('Sort by:', value);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <Header cartItemCount={cartCount} />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2" data-testid="text-catalog-title">
            {categoryTitle}
          </h1>
          <p className="text-muted-foreground" data-testid="text-product-count">
            {allProducts.length} products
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
            <ProductGrid products={allProducts} onAddToCart={handleAddToCart} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
