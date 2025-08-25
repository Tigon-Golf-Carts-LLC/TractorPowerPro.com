import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Tractor } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/", current: location === "/" },
    { name: "Equipment", href: "/equipment", current: location === "/equipment" },
    { name: "Skid Steers", href: "/skid-steers", current: location === "/skid-steers" },
    { name: "Backhoes", href: "/backhoes", current: location === "/backhoes" },
    { name: "About", href: "/about", current: location === "/about" },
    { name: "Contact", href: "/contact", current: location === "/contact" },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <Tractor className="text-brand-orange text-3xl" />
            <div>
              <h1 className="text-2xl font-heading font-bold text-brand-dark">
                Tractor Power Pro
              </h1>
              <p className="text-sm text-steel-gray">
                Small & Mid-Size Equipment Specialists
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors hover:text-brand-orange ${
                  item.current ? "text-brand-orange" : "text-brand-dark"
                }`}
                data-testid={`nav-${item.name.toLowerCase().replace(" ", "-")}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <a
              href="tel:555-872-2867"
              className="hidden md:flex items-center text-brand-orange font-semibold hover:text-orange-600 transition-colors"
              data-testid="phone-link"
            >
              <Phone className="mr-2 h-4 w-4" />
              555-TRACTOR
            </a>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="md:hidden"
                  data-testid="mobile-menu-button"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`font-medium transition-colors hover:text-brand-orange ${
                        item.current ? "text-brand-orange" : "text-brand-dark"
                      }`}
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-nav-${item.name.toLowerCase().replace(" ", "-")}`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <a
                    href="tel:555-872-2867"
                    className="flex items-center text-brand-orange font-semibold hover:text-orange-600 transition-colors mt-6"
                    data-testid="mobile-phone-link"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    555-TRACTOR
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
