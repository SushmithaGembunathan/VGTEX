import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { Link } from "wouter";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  stock: number;
  category: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const stockStatus = product.stock === 0 ? 'out' : product.stock < 5 ? 'low' : 'in';
  
  return (
    <Card className="group overflow-hidden hover-elevate" data-testid={`card-product-${product.id}`}>
      <Link href={`/product/${product.id}`}>
        <a>
          <div className="relative aspect-[3/4] overflow-hidden bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
              data-testid={`img-product-${product.id}`}
            />
            {stockStatus === 'low' && (
              <Badge className="absolute top-2 right-2 bg-amber-500" data-testid="badge-low-stock">
                Low Stock
              </Badge>
            )}
            {stockStatus === 'out' && (
              <Badge className="absolute top-2 right-2 bg-destructive" data-testid="badge-out-stock">
                Out of Stock
              </Badge>
            )}
          </div>
        </a>
      </Link>
      
      <CardContent className="p-4">
        <Link href={`/product/${product.id}`}>
          <a>
            <h3 className="font-serif text-lg font-semibold mb-1 line-clamp-2" data-testid={`text-name-${product.id}`}>
              {product.name}
            </h3>
          </a>
        </Link>
        <p className="text-sm text-muted-foreground mb-2" data-testid={`text-category-${product.id}`}>
          {product.category}
        </p>
        <p className="font-accent text-2xl font-bold text-primary" data-testid={`text-price-${product.id}`}>
          ₹{product.price.toLocaleString('en-IN')}
        </p>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          className="flex-1"
          disabled={stockStatus === 'out'}
          onClick={() => onAddToCart?.(product.id)}
          data-testid={`button-add-cart-${product.id}`}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
