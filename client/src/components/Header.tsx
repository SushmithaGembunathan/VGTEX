import { ShoppingCart, Search, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useState } from "react";

interface HeaderProps {
  cartItemCount?: number;
  onMenuClick?: () => void;
}

export default function Header({ cartItemCount = 0, onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={onMenuClick}
              data-testid="button-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <Link href="/">
              <a className="flex items-center" data-testid="link-home">
                <h1 className="font-serif text-2xl font-bold text-primary">SareeVilla</h1>
              </a>
            </Link>
          </div>

          <div className="hidden flex-1 max-w-xl md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for sarees..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" data-testid="button-account">
              <User className="h-5 w-5" />
            </Button>
            <Link href="/cart">
              <a data-testid="link-cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -right-1 -top-1 h-5 min-w-[1.25rem] rounded-full px-1 text-xs"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </a>
            </Link>
          </div>
        </div>

        <div className="flex h-12 items-center gap-6 overflow-x-auto">
          <nav className="flex items-center gap-6">
            <Link href="/catalog/all">
              <a className="text-sm font-medium hover-elevate px-2 py-1 rounded-md" data-testid="link-all-sarees">
                All Sarees
              </a>
            </Link>
            <Link href="/catalog/silk">
              <a className="text-sm font-medium hover-elevate px-2 py-1 rounded-md" data-testid="link-silk">
                Silk
              </a>
            </Link>
            <Link href="/catalog/cotton">
              <a className="text-sm font-medium hover-elevate px-2 py-1 rounded-md" data-testid="link-cotton">
                Cotton
              </a>
            </Link>
            <Link href="/catalog/designer">
              <a className="text-sm font-medium hover-elevate px-2 py-1 rounded-md" data-testid="link-designer">
                Designer
              </a>
            </Link>
            <Link href="/catalog/handloom">
              <a className="text-sm font-medium hover-elevate px-2 py-1 rounded-md" data-testid="link-handloom">
                Handloom
              </a>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
