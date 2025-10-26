import CartItem from '../CartItem'
import productImage from '@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png'

export default function CartItemExample() {
  const item = {
    id: '1',
    name: 'Peacock Blue Silk Saree with Golden Zari',
    price: 8999,
    image: productImage,
    quantity: 2
  }

  return (
    <div className="max-w-2xl">
      <CartItem 
        item={item}
        onUpdateQuantity={(id, qty) => console.log('Update quantity:', id, qty)}
        onRemove={(id) => console.log('Remove:', id)}
      />
    </div>
  )
}
