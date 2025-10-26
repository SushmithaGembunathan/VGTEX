import ProductGrid from '../ProductGrid'
import silkImage from '@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png'
import cottonImage from '@assets/generated_images/Cotton_saree_product_photo_6e7ba4eb.png'
import designerImage from '@assets/generated_images/Designer_saree_on_mannequin_1b87c901.png'

export default function ProductGridExample() {
  const products = [
    {
      id: '1',
      name: 'Peacock Blue Silk Saree',
      price: 8999,
      image: silkImage,
      stock: 3,
      category: 'Silk Sarees'
    },
    {
      id: '2',
      name: 'Pink Cotton Saree',
      price: 3499,
      image: cottonImage,
      stock: 12,
      category: 'Cotton Sarees'
    },
    {
      id: '3',
      name: 'Emerald Designer Saree',
      price: 15999,
      image: designerImage,
      stock: 0,
      category: 'Designer Sarees'
    }
  ]

  return (
    <div className="p-8">
      <ProductGrid products={products} onAddToCart={(id) => console.log('Add to cart:', id)} />
    </div>
  )
}
