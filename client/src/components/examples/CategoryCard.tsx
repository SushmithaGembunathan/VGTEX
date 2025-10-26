import CategoryCard from '../CategoryCard'
import categoryImage from '@assets/generated_images/Silk_saree_detail_shot_e6aa34bb.png'

export default function CategoryCardExample() {
  return (
    <div className="max-w-sm">
      <CategoryCard 
        title="Silk Sarees" 
        image={categoryImage}
        itemCount={24}
        href="/catalog/silk"
      />
    </div>
  )
}
