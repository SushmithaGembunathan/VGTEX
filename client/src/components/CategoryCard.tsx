import { Card } from "@/components/ui/card";
import { Link } from "wouter";

interface CategoryCardProps {
  title: string;
  image: string;
  itemCount: number;
  href: string;
}

export default function CategoryCard({ title, image, itemCount, href }: CategoryCardProps) {
  return (
    <Link href={href}>
      <a data-testid={`link-category-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <Card className="group overflow-hidden hover-elevate">
          <div className="relative aspect-square overflow-hidden">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="font-serif text-2xl font-bold mb-1" data-testid={`text-category-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
                {title}
              </h3>
              <p className="text-sm text-white/90" data-testid={`text-category-count-${title.toLowerCase().replace(/\s+/g, '-')}`}>
                {itemCount} items
              </p>
            </div>
          </div>
        </Card>
      </a>
    </Link>
  );
}
