import { useQuery } from "@tanstack/react-query";
import { type Equipment } from "@shared/schema";
import Navigation from "@/components/navigation";
import EquipmentCard from "@/components/equipment-card";
import Footer from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import heroImage from "@assets/a-photograph-of-a-compact-yellow-tigon-s_zf5iMkjWR0il1MKzPgp1og_LK_CFIKFRsq-mUWj2L54Aw_1756213650318.jpeg";

export default function Backhoes() {
  const { data: equipment, isLoading } = useQuery<Equipment[]>({
    queryKey: ["/api/equipment/type/backhoe"],
  });

  const benefits = [
    "Powerful digging capability",
    "Versatile front loader",
    "Excellent reach and depth",
    "Stable four-wheel drive",
    "Multi-purpose functionality"
  ];

  const applications = [
    "Excavation projects",
    "Utility installations",
    "Road construction",
    "Site preparation",
    "Trenching operations"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-brand-dark text-white py-20 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(31, 41, 55, 0.8), rgba(31, 41, 55, 0.8)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-steel-gray text-white px-4 py-2 text-lg font-semibold mb-6">
              BACKHOE LOADERS
            </Badge>
            <h1 className="text-5xl font-heading font-bold mb-6">
              Versatile Backhoe Loaders
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Powerful and versatile machines perfect for excavation, loading, and construction 
              projects. Our backhoe fleet combines reliability with performance.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits & Applications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-heading font-bold text-brand-dark mb-6">
                  Why Choose Our Backhoes?
                </h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center" data-testid={`benefit-${index}`}>
                      <CheckCircle className="h-5 w-5 text-brand-orange mr-3" />
                      <span className="text-steel-gray">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-heading font-bold text-brand-dark mb-6">
                  Perfect Applications
                </h3>
                <ul className="space-y-4">
                  {applications.map((application, index) => (
                    <li key={index} className="flex items-center" data-testid={`application-${index}`}>
                      <CheckCircle className="h-5 w-5 text-brand-orange mr-3" />
                      <span className="text-steel-gray">{application}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-brand-dark mb-4">
              Available Backhoes
            </h2>
            <p className="text-xl text-steel-gray">
              Choose from our selection of reliable backhoe loaders
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-2xl h-96" />
              ))}
            </div>
          ) : equipment && equipment.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {equipment.map((item) => (
                <EquipmentCard key={item.id} equipment={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-2xl font-heading font-semibold text-brand-dark mb-4">
                No Backhoes Available
              </h3>
              <p className="text-steel-gray">
                Currently no backhoes are available. Please check back later or contact us directly.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
