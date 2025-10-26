import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface FilterSidebarProps {
  onFilterChange?: (filters: any) => void;
}

export default function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>([]);

  const handleCategoryChange = (category: string, checked: boolean) => {
    const updated = checked
      ? [...selectedCategories, category]
      : selectedCategories.filter(c => c !== category);
    setSelectedCategories(updated);
    console.log('Categories:', updated);
  };

  const handleAvailabilityChange = (status: string, checked: boolean) => {
    const updated = checked
      ? [...availability, status]
      : availability.filter(s => s !== status);
    setAvailability(updated);
    console.log('Availability:', updated);
  };

  const handleApplyFilters = () => {
    console.log('Apply filters:', { priceRange, selectedCategories, availability });
    onFilterChange?.({ priceRange, selectedCategories, availability });
  };

  const handleClearFilters = () => {
    setPriceRange([0, 20000]);
    setSelectedCategories([]);
    setAvailability([]);
    console.log('Filters cleared');
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Category</h3>
            <div className="space-y-2">
              {['Silk', 'Cotton', 'Designer', 'Handloom'].map((category) => (
                <div key={category} className="flex items-center gap-2">
                  <Checkbox
                    id={`category-${category}`}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                    data-testid={`checkbox-category-${category.toLowerCase()}`}
                  />
                  <Label htmlFor={`category-${category}`} className="cursor-pointer">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Price Range</h3>
            <div className="space-y-4">
              <Slider
                min={0}
                max={20000}
                step={500}
                value={priceRange}
                onValueChange={setPriceRange}
                data-testid="slider-price"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span data-testid="text-price-min">₹{priceRange[0].toLocaleString('en-IN')}</span>
                <span data-testid="text-price-max">₹{priceRange[1].toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Availability</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="in-stock"
                  checked={availability.includes('in-stock')}
                  onCheckedChange={(checked) => handleAvailabilityChange('in-stock', checked as boolean)}
                  data-testid="checkbox-in-stock"
                />
                <Label htmlFor="in-stock" className="cursor-pointer">
                  In Stock
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="low-stock"
                  checked={availability.includes('low-stock')}
                  onCheckedChange={(checked) => handleAvailabilityChange('low-stock', checked as boolean)}
                  data-testid="checkbox-low-stock"
                />
                <Label htmlFor="low-stock" className="cursor-pointer">
                  Low Stock
                </Label>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <Button className="w-full" onClick={handleApplyFilters} data-testid="button-apply-filters">
              Apply Filters
            </Button>
            <Button variant="outline" className="w-full" onClick={handleClearFilters} data-testid="button-clear-filters">
              Clear All
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
