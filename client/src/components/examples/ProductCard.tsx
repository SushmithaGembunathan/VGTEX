import ProductCard from '../ProductCard'
import productImage from '@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png'

export default function ProductCardExample() {
  const product = {
    id: '1',
    name: 'Peacock Blue Silk Saree with Golden Zari',
    price: 8999,
    image: productImage,
    stock: 3,
    category: 'Silk Sarees'
  }

  return (
    <div className="max-w-sm">
      <ProductCard 
        product={product} 
        onAddToCart={(id) => console.log('Add to cart:', id)} 
      />
    </div>
  )
}
