import { Shield, Truck, Award } from "lucide-react";

export default function FeatureSection() {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Feature
            icon={<Shield className="h-8 w-8" />}
            title="100% Authentic"
            description="Every saree is handpicked and verified for authenticity and quality"
          />
          <Feature
            icon={<Award className="h-8 w-8" />}
            title="Premium Quality"
            description="Crafted by skilled artisans using traditional techniques"
          />
          <Feature
            icon={<Truck className="h-8 w-8" />}
            title="Free Shipping"
            description="Fast and secure delivery across India on all orders"
          />
        </div>
      </div>
    </section>
  );
}

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function Feature({ icon, title, description }: FeatureProps) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
        {icon}
      </div>
      <h3 className="font-accent text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}
