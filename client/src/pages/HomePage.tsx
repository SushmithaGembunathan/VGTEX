import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ProductGrid from "@/components/ProductGrid";
import FeatureSection from "@/components/FeatureSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import type { Product } from "@shared/schema";
import silkImage from "@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png";
import cottonImage from "@assets/generated_images/Cotton_saree_product_photo_6e7ba4eb.png";
import designerImage from "@assets/generated_images/Designer_saree_on_mannequin_1b87c901.png";

export default function HomePage() {
  const { data: products = [], isLoading: productsLoading, isError: productsError } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: cartItems = [] } = useQuery<any[]>({
    queryKey: ["/api/cart"],
  });

  const categories = [
    { title: "Silk Sarees", image: silkImage, itemCount: products.filter(p => p.category.toLowerCase() === "silk").length, href: "/catalog/silk" },
    { title: "Cotton Sarees", image: cottonImage, itemCount: products.filter(p => p.category.toLowerCase() === "cotton").length, href: "/catalog/cotton" },
    { title: "Designer Sarees", image: designerImage, itemCount: products.filter(p => p.category.toLowerCase() === "designer").length, href: "/catalog/designer" },
  ];

  const newArrivals = products.slice(0, 8).map(product => ({
    id: product.id,
    name: product.name,
    price: parseFloat(product.price),
    image: product.images[0] || "https://via.placeholder.com/400",
    stock: product.stock,
    category: product.category,
  }));

  const handleAddToCart = (productId: string) => {
    console.log('Add to cart:', productId);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <Header cartItemCount={cartItems.length} />
      
      <main className="flex-1">
        <Hero />

        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" data-testid="text-collection-title">
              Shop by Collection
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our carefully curated collections of authentic sarees
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </section>

        <FeatureSection />

        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" data-testid="text-new-arrivals-title">
              New Arrivals
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our latest collection of exquisite sarees
            </p>
          </div>
          {productsLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : productsError ? (
            <div className="text-center py-12 text-destructive">
              Failed to load products. Please try again later.
            </div>
          ) : newArrivals.length > 0 ? (
            <ProductGrid products={newArrivals} onAddToCart={handleAddToCart} />
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No products available yet. Check back soon!
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
