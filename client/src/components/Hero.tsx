import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Elegant_saree_hero_image_c7a6ba04.png";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4" data-testid="text-hero-title">
          Timeless Elegance
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
          Discover our exquisite collection of handcrafted sarees that celebrate tradition and grace
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/catalog/all">
            <a data-testid="link-shop-now">
              <Button size="lg" variant="default" className="text-lg">
                Shop Now
              </Button>
            </a>
          </Link>
          <Link href="/catalog/designer">
            <a data-testid="link-designer-collection">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg backdrop-blur-sm bg-white/10 text-white border-white/30 hover:bg-white/20"
              >
                Designer Collection
              </Button>
            </a>
          </Link>
        </div>
        
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/catalog/silk">
            <a data-testid="link-hero-silk">
              <Badge categoryName="Silk Sarees" />
            </a>
          </Link>
          <Link href="/catalog/cotton">
            <a data-testid="link-hero-cotton">
              <Badge categoryName="Cotton Sarees" />
            </a>
          </Link>
          <Link href="/catalog/handloom">
            <a data-testid="link-hero-handloom">
              <Badge categoryName="Handloom Sarees" />
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Badge({ categoryName }: { categoryName: string }) {
  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-6 py-2 text-white font-medium hover-elevate">
      {categoryName}
    </div>
  );
}
