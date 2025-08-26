import { useQuery } from "@tanstack/react-query";
import { type Equipment } from "@shared/schema";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Phone, Mail, Calendar } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/a-photograph-of-a-bright-yellow-tigon-sk_e8EVPyW0RFOS8L0EnNGYKw_LK_CFIKFRsq-mUWj2L54Aw_1756213650318.jpeg";

export default function SSL3500() {
  const { data: equipment, isLoading } = useQuery<Equipment>({
    queryKey: ["/api/equipment/2"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="bg-gray-200 animate-pulse rounded-2xl h-96 w-full max-w-4xl mx-4" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!equipment) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-brand-dark mb-4">Equipment Not Found</h1>
          <Link href="/equipment">
            <Button>Back to Equipment</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const specifications = JSON.parse(equipment.specifications);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-brand-dark text-white py-16 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(31, 41, 55, 0.8), rgba(31, 41, 55, 0.8)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-brand-orange text-white px-4 py-2 text-lg font-semibold mb-6">
              TRACK SKID STEER
            </Badge>
            <h1 className="text-5xl font-heading font-bold mb-6">
              {equipment.name}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {equipment.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Equipment Image */}
            <div>
              <img
                src={equipment.imageUrl}
                alt={equipment.name}
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>

            {/* Equipment Details */}
            <div>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-2xl font-heading font-bold text-brand-dark">
                    Equipment Specifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-steel-gray font-medium">Model:</span>
                      <p className="font-bold text-brand-dark">{equipment.model}</p>
                    </div>
                    <div>
                      <span className="text-steel-gray font-medium">Operating Weight:</span>
                      <p className="font-bold text-brand-dark">{equipment.operatingWeight.toLocaleString()} lbs</p>
                    </div>
                    {equipment.liftCapacity && (
                      <div>
                        <span className="text-steel-gray font-medium">Lift Capacity:</span>
                        <p className="font-bold text-brand-dark">{equipment.liftCapacity.toLocaleString()} lbs</p>
                      </div>
                    )}
                    <div>
                      <span className="text-steel-gray font-medium">Engine:</span>
                      <p className="font-bold text-brand-dark">{specifications.engine}</p>
                    </div>
                    <div>
                      <span className="text-steel-gray font-medium">Hydraulic Flow:</span>
                      <p className="font-bold text-brand-dark">{specifications.hydraulicFlow}</p>
                    </div>
                    <div>
                      <span className="text-steel-gray font-medium">Travel Speed:</span>
                      <p className="font-bold text-brand-dark">{specifications.travelSpeed}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pricing */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-2xl font-heading font-bold text-brand-dark">
                    Rental Rates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-gray-100 rounded-lg">
                      <h4 className="font-semibold text-steel-gray">Daily</h4>
                      <p className="text-2xl font-bold text-brand-orange">${equipment.dailyRate}</p>
                    </div>
                    <div className="p-4 bg-gray-100 rounded-lg">
                      <h4 className="font-semibold text-steel-gray">Weekly</h4>
                      <p className="text-2xl font-bold text-brand-orange">${equipment.weeklyRate}</p>
                    </div>
                    <div className="p-4 bg-gray-100 rounded-lg">
                      <h4 className="font-semibold text-steel-gray">Monthly</h4>
                      <p className="text-2xl font-bold text-brand-orange">${equipment.monthlyRate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  className="bg-brand-orange hover:bg-orange-600 text-white flex-1"
                >
                  <Link href="/contact">
                    <Calendar className="mr-2 h-5 w-5" />
                    Request Quote
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-brand-dark hover:bg-brand-dark hover:text-white flex-1"
                >
                  <a href="tel:555-872-2867">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-brand-dark mb-4">
              Perfect For These Applications
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Heavy Construction",
              "Rough Terrain Work",
              "Material Loading",
              "Demolition",
              "Site Preparation",
              "Large Scale Projects",
              "All-Weather Operation",
              "Challenging Conditions"
            ].map((application, index) => (
              <div key={index} className="flex items-center">
                <CheckCircle className="h-5 w-5 text-brand-orange mr-3" />
                <span className="text-steel-gray">{application}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}