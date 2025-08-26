import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Phone } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/a-photograph-of-a-bright-yellow-tigon-sk_e8EVPyW0RFOS8L0EnNGYKw_LK_CFIKFRsq-mUWj2L54Aw_1756213650318.jpeg";

export default function Hero() {
  return (
    <section className="relative bg-brand-dark text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(31, 41, 55, 0.8), rgba(31, 41, 55, 0.8)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Power Your Project with{" "}
              <span className="text-brand-orange">Professional Equipment</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Specializing in small and mid-size skid steers and backhoes. Quality
              equipment, reliable service, competitive rates for contractors and
              businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 text-lg"
                data-testid="browse-equipment-button"
              >
                <Link href="/equipment">
                  <Search className="mr-2 h-5 w-5" />
                  Browse Equipment
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-white hover:bg-white hover:text-brand-dark text-white px-8 py-4 text-lg"
                data-testid="get-quote-button"
              >
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Get Quote
                </Link>
              </Button>
            </div>
          </div>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-2xl font-heading font-bold text-brand-orange">
                Quick Equipment Search
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select>
                <SelectTrigger className="bg-white text-brand-dark font-medium" data-testid="equipment-type-select">
                  <SelectValue placeholder="Select Equipment Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="skid-steer">Skid Steer Loaders</SelectItem>
                  <SelectItem value="backhoe">Backhoe Loaders</SelectItem>
                  <SelectItem value="excavator">Mini Excavators</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="bg-white text-brand-dark font-medium" data-testid="size-category-select">
                  <SelectValue placeholder="Size Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small (Under 2,000 lbs)</SelectItem>
                  <SelectItem value="mid-size">Mid-Size (2,000-6,000 lbs)</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                className="w-full bg-brand-orange hover:bg-orange-600 text-white py-3"
                data-testid="search-equipment-button"
              >
                Search Equipment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
