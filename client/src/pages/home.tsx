import { useQuery } from "@tanstack/react-query";
import { type Equipment } from "@shared/schema";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import EquipmentCard from "@/components/equipment-card";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Tag, Wrench, Truck, Star, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/a-photograph-of-a-bright-yellow-tigon-sk_e8EVPyW0RFOS8L0EnNGYKw_LK_CFIKFRsq-mUWj2L54Aw_1756213650318.jpeg";

export default function Home() {
  const { data: equipment, isLoading } = useQuery<Equipment[]>({
    queryKey: ["/api/equipment"],
  });

  const featuredEquipment = equipment?.slice(0, 3) || [];

  const services = [
    {
      icon: Calendar,
      title: "Equipment Rental",
      description: "Daily, weekly, and monthly rental options for all equipment types."
    },
    {
      icon: Tag,
      title: "Equipment Sales", 
      description: "Quality used equipment for purchase with financing options available."
    },
    {
      icon: Wrench,
      title: "Maintenance",
      description: "Professional maintenance and repair services to keep equipment running."
    },
    {
      icon: Truck,
      title: "Delivery",
      description: "Fast and reliable equipment delivery throughout our service area."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Martinez",
      company: "Martinez Landscaping",
      content: "Excellent service and well-maintained equipment. The skid steer we rented was perfect for our landscaping project and delivered on time.",
      initials: "SM"
    },
    {
      name: "David Johnson", 
      company: "Johnson Construction",
      content: "Tractor Power Pro has been our go-to for equipment rentals. Professional staff, competitive rates, and reliable equipment every time.",
      initials: "DJ"
    },
    {
      name: "Robert Lee",
      company: "Lee Excavation", 
      content: "Great selection of mid-size equipment perfect for our commercial projects. The backhoe we purchased has been running strong for over a year.",
      initials: "RL"
    }
  ];

  const benefits = [
    {
      title: "Quality Equipment",
      description: "All equipment maintained to manufacturer specifications with regular inspections."
    },
    {
      title: "Competitive Rates",
      description: "Fair pricing on rentals and sales with flexible payment options available."
    },
    {
      title: "Expert Support", 
      description: "Knowledgeable staff ready to help you select the right equipment for your project."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Hero />

      {/* Featured Equipment Section */}
      <section className="py-20 bg-white" data-testid="featured-equipment-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-brand-dark mb-4">
              Featured Equipment
            </h2>
            <p className="text-xl text-steel-gray max-w-3xl mx-auto">
              Professional-grade skid steers and backhoes perfect for small to mid-size 
              operations. All equipment maintained to the highest standards.
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-2xl h-96" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {featuredEquipment.map((item) => (
                <EquipmentCard key={item.id} equipment={item} />
              ))}
            </div>
          )}

          <div className="text-center">
            <Button 
              asChild
              size="lg"
              className="bg-brand-dark hover:bg-gray-800 text-white px-8 py-4 text-lg"
              data-testid="view-all-equipment-button"
            >
              <Link href="/equipment">View All Equipment</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-100" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-brand-dark mb-4">
              Our Services
            </h2>
            <p className="text-xl text-steel-gray max-w-3xl mx-auto">
              Complete equipment solutions for your project needs. From rentals to sales, 
              we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`service-card-${index}`}
              >
                <CardContent className="p-0">
                  <div className="bg-brand-orange/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="text-brand-orange text-2xl h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-brand-dark mb-3">
                    {service.title}
                  </h3>
                  <p className="text-steel-gray">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-brand-dark mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-steel-gray">
              Trusted by contractors and businesses across the region
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="bg-gray-50 rounded-2xl p-8"
                data-testid={`testimonial-card-${index}`}
              >
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-brand-orange text-brand-orange" />
                    ))}
                  </div>
                  <p className="text-steel-gray mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center text-white font-bold mr-4">
                      {testimonial.initials}
                    </div>
                    <div>
                      <h4 className="font-semibold text-brand-dark">{testimonial.name}</h4>
                      <p className="text-steel-gray text-sm">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-brand-dark text-white" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold mb-6">
                Why Choose Tractor Power Pro?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                With over 15 years in the equipment industry, we specialize in providing 
                small and mid-size contractors with the reliable equipment they need to 
                get the job done right.
              </p>

              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start" data-testid={`benefit-${index}`}>
                    <div className="bg-brand-orange w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                      <CheckCircle className="text-white h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-gray-300">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional equipment maintenance facility"
                className="rounded-2xl shadow-2xl"
                data-testid="about-image"
              />

              <div className="grid grid-cols-3 gap-4 text-center">
                <Card className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border-white/20">
                  <CardContent className="p-0">
                    <h3 className="text-3xl font-bold text-brand-orange mb-1">15+</h3>
                    <p className="text-gray-300 text-sm">Years Experience</p>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border-white/20">
                  <CardContent className="p-0">
                    <h3 className="text-3xl font-bold text-brand-orange mb-1">50+</h3>
                    <p className="text-gray-300 text-sm">Equipment Units</p>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border-white/20">
                  <CardContent className="p-0">
                    <h3 className="text-3xl font-bold text-brand-orange mb-1">500+</h3>
                    <p className="text-gray-300 text-sm">Happy Customers</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
