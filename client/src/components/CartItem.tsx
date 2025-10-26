import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";

export interface CartItemData {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartItemProps {
  item: CartItemData;
  onUpdateQuantity?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const [quantity, setQuantity] = useState(item.quantity);

  const handleDecrease = () => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      onUpdateQuantity?.(item.id, newQty);
    }
  };

  const handleIncrease = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    onUpdateQuantity?.(item.id, newQty);
  };

  const handleQuantityChange = (value: string) => {
    const num = parseInt(value) || 1;
    setQuantity(num);
    onUpdateQuantity?.(item.id, num);
  };

  return (
    <Card className="p-4" data-testid={`cart-item-${item.id}`}>
      <div className="flex gap-4">
        <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden bg-muted">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            data-testid={`img-cart-item-${item.id}`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex justify-between gap-2 mb-2">
            <h3 className="font-semibold line-clamp-2" data-testid={`text-cart-item-name-${item.id}`}>
              {item.name}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove?.(item.id)}
              data-testid={`button-remove-${item.id}`}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <p className="font-accent text-xl font-bold text-primary mb-3" data-testid={`text-cart-item-price-${item.id}`}>
            ₹{item.price.toLocaleString('en-IN')}
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleDecrease}
              disabled={quantity <= 1}
              data-testid={`button-decrease-${item.id}`}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(e.target.value)}
              className="w-16 text-center"
              min="1"
              data-testid={`input-quantity-${item.id}`}
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleIncrease}
              data-testid={`button-increase-${item.id}`}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
