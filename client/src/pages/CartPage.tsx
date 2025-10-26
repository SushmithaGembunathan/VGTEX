import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartItem, { type CartItemData } from "@/components/CartItem";
import OrderSummary from "@/components/OrderSummary";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";

//todo: remove mock functionality
import silkImage from "@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png";
import cottonImage from "@assets/generated_images/Cotton_saree_product_photo_6e7ba4eb.png";

export default function CartPage() {
  //todo: remove mock functionality
  const [cartItems, setCartItems] = useState<CartItemData[]>([
    { id: "1", name: "Peacock Blue Silk Saree with Golden Zari", price: 8999, image: silkImage, quantity: 1 },
    { id: "2", name: "Pink Cotton Saree with Floral Print", price: 3499, image: cottonImage, quantity: 2 },
  ]);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(prev => 
      prev.map(item => item.id === id ? { ...item, quantity } : item)
    );
  };

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    console.log('Proceed to checkout');
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header cartItemCount={cartItems.length} />

      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8" data-testid="text-cart-title">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
            <h2 className="font-serif text-2xl font-semibold mb-2" data-testid="text-empty-cart">
              Your cart is empty
            </h2>
            <p className="text-muted-foreground mb-6">
              Add some beautiful sarees to get started
            </p>
            <Link href="/catalog/all">
              <a data-testid="link-continue-shopping">
                <Button size="lg">Continue Shopping</Button>
              </a>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <div className="lg:col-span-1">
              <OrderSummary subtotal={subtotal} onCheckout={handleCheckout} />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
