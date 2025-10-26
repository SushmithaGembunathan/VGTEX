import OrderSummary from '../OrderSummary'

export default function OrderSummaryExample() {
  return (
    <div className="max-w-sm">
      <OrderSummary 
        subtotal={17998}
        shipping={0}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  )
}
