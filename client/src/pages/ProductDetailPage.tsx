import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Minus, Plus, Shield, Truck, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useRoute, Link } from "wouter";

//todo: remove mock functionality
import silkImage from "@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png";

export default function ProductDetailPage() {
  const [, params] = useRoute("/product/:id");
  const [cartCount, setCartCount] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  //todo: remove mock functionality
  const product = {
    id: params?.id || "1",
    name: "Peacock Blue Silk Saree with Golden Zari Embroidery",
    price: 8999,
    images: [silkImage, silkImage, silkImage, silkImage],
    stock: 8,
    category: "Silk Sarees",
    description: "Exquisite peacock blue silk saree featuring intricate golden zari embroidery work. This elegant piece showcases traditional craftsmanship with contemporary design sensibilities. Perfect for weddings, festivals, and special occasions.",
    material: "Pure Silk with Zari Work",
    dimensions: "5.5 meters length, 1.2 meters blouse piece",
    care: "Dry clean only. Store in a cool, dry place away from direct sunlight.",
    features: [
      "100% Pure Silk Fabric",
      "Hand-woven Golden Zari Work",
      "Traditional Motifs",
      "Includes Blouse Piece",
      "Made by Master Artisans"
    ]
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + quantity);
    console.log('Added to cart:', product.id, 'quantity:', quantity);
  };

  const stockStatus = product.stock === 0 ? 'out' : product.stock < 5 ? 'low' : 'in';

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header cartItemCount={cartCount} />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/catalog/all">
            <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-back-catalog">
              ← Back to Catalog
            </a>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-[3/4] mb-4 rounded-lg overflow-hidden bg-muted">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="img-product-main"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                  data-testid={`button-thumbnail-${index}`}
                >
                  <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4" data-testid="text-product-name">
              {product.name}
            </h1>
            
            <div className="mb-4">
              <p className="text-muted-foreground mb-2" data-testid="text-product-category">
                {product.category}
              </p>
              {stockStatus === 'in' && (
                <Badge className="bg-green-500" data-testid="badge-in-stock">
                  In Stock ({product.stock} available)
                </Badge>
              )}
              {stockStatus === 'low' && (
                <Badge className="bg-amber-500" data-testid="badge-low-stock">
                  Low Stock ({product.stock} remaining)
                </Badge>
              )}
              {stockStatus === 'out' && (
                <Badge className="bg-destructive" data-testid="badge-out-stock">
                  Out of Stock
                </Badge>
              )}
            </div>

            <p className="font-accent text-4xl font-bold text-primary mb-6" data-testid="text-product-price">
              ₹{product.price.toLocaleString('en-IN')}
            </p>

            <p className="text-muted-foreground mb-6" data-testid="text-product-description">
              {product.description}
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 text-center"
                    min="1"
                    max={product.stock}
                    data-testid="input-quantity"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                disabled={stockStatus === 'out'}
                onClick={handleAddToCart}
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
            </div>

            <div className="space-y-3 mb-8 p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-5 w-5 text-primary" />
                <span>100% Authentic Products</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Truck className="h-5 w-5 text-primary" />
                <span>Free Shipping on All Orders</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw className="h-5 w-5 text-primary" />
                <span>Easy Returns & Exchange</span>
              </div>
            </div>

            <div className="space-y-4">
              <details className="group">
                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center">
                  Material & Care
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>
                <div className="mt-2 text-muted-foreground text-sm">
                  <p className="mb-2"><strong>Material:</strong> {product.material}</p>
                  <p><strong>Care Instructions:</strong> {product.care}</p>
                </div>
              </details>

              <details className="group">
                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center">
                  Dimensions
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>
                <div className="mt-2 text-muted-foreground text-sm">
                  <p>{product.dimensions}</p>
                </div>
              </details>

              <details className="group">
                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center">
                  Features
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>
                <div className="mt-2">
                  <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                    {product.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
