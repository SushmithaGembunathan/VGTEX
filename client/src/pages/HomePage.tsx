import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ProductGrid from "@/components/ProductGrid";
import FeatureSection from "@/components/FeatureSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { useState } from "react";

//todo: remove mock functionality
import silkImage from "@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png";
import cottonImage from "@assets/generated_images/Cotton_saree_product_photo_6e7ba4eb.png";
import designerImage from "@assets/generated_images/Designer_saree_on_mannequin_1b87c901.png";
import handloomImage from "@assets/generated_images/Handloom_saree_product_shot_46cb88c5.png";
import banarsiImage from "@assets/generated_images/Banarasi_silk_saree_997c7f82.png";

export default function HomePage() {
  const [cartCount, setCartCount] = useState(0);

  //todo: remove mock functionality
  const categories = [
    { title: "Silk Sarees", image: silkImage, itemCount: 24, href: "/catalog/silk" },
    { title: "Cotton Sarees", image: cottonImage, itemCount: 18, href: "/catalog/cotton" },
    { title: "Designer Sarees", image: designerImage, itemCount: 12, href: "/catalog/designer" },
  ];

  //todo: remove mock functionality
  const newArrivals = [
    { id: "1", name: "Peacock Blue Silk Saree with Golden Zari", price: 8999, image: silkImage, stock: 3, category: "Silk Sarees" },
    { id: "2", name: "Pink Cotton Saree with Floral Print", price: 3499, image: cottonImage, stock: 12, category: "Cotton Sarees" },
    { id: "3", name: "Emerald Designer Saree with Sequins", price: 15999, image: designerImage, stock: 0, category: "Designer Sarees" },
    { id: "4", name: "Coral Handloom Saree", price: 4999, image: handloomImage, stock: 8, category: "Handloom Sarees" },
    { id: "5", name: "Royal Purple Banarasi Silk", price: 12999, image: banarsiImage, stock: 5, category: "Silk Sarees" },
    { id: "6", name: "Traditional Gold Zari Silk", price: 9999, image: silkImage, stock: 6, category: "Silk Sarees" },
    { id: "7", name: "Pastel Cotton Daily Wear", price: 2999, image: cottonImage, stock: 15, category: "Cotton Sarees" },
    { id: "8", name: "Bridal Collection Designer", price: 25999, image: designerImage, stock: 2, category: "Designer Sarees" },
  ];

  const handleAddToCart = (productId: string) => {
    setCartCount(prev => prev + 1);
    console.log('Added to cart:', productId);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <Header cartItemCount={cartCount} />
      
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
          <ProductGrid products={newArrivals} onAddToCart={handleAddToCart} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
