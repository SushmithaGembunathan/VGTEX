import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    console.log('Subscribe:', email);
    setEmail("");
  };

  return (
    <footer className="border-t bg-card mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/catalog/silk">
                  <a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-silk">
                    Silk Sarees
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/catalog/cotton">
                  <a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-cotton">
                    Cotton Sarees
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/catalog/designer">
                  <a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-designer">
                    Designer Collection
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/catalog/handloom">
                  <a className="text-muted-foreground hover:text-foreground" data-testid="link-footer-handloom">
                    Handloom Sarees
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-about">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-craftsmanship">
                  Craftsmanship
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-sustainability">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-shipping">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-returns">
                  Returns & Exchange
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-contact">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-faq">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe to get special offers and updates
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-newsletter"
              />
              <Button onClick={handleSubscribe} data-testid="button-subscribe">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t">
          <p className="text-sm text-muted-foreground">
            © 2025 SareeVilla. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Button variant="ghost" size="icon" data-testid="button-facebook">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-instagram">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-twitter">
              <Twitter className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
