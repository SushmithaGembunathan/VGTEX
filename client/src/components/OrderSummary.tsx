import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface OrderSummaryProps {
  subtotal: number;
  shipping?: number;
  onCheckout?: () => void;
}

export default function OrderSummary({ subtotal, shipping = 0, onCheckout }: OrderSummaryProps) {
  const total = subtotal + shipping;

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium" data-testid="text-subtotal">
              ₹{subtotal.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span className="font-medium text-green-600" data-testid="text-shipping">
              {shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}
            </span>
          </div>
        </div>

        <Separator />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span data-testid="text-total">₹{total.toLocaleString('en-IN')}</span>
        </div>

        <Button className="w-full" size="lg" onClick={onCheckout} data-testid="button-checkout">
          Proceed to Checkout
        </Button>

        <div className="text-center text-xs text-muted-foreground">
          Secure checkout powered by Stripe
        </div>
      </CardContent>
    </Card>
  );
}
