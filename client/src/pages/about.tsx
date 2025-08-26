import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Award, Users, Wrench, Shield } from "lucide-react";
import heroImage from "@assets/a-photograph-of-a-bright-yellow-tigon-sk_e8EVPyW0RFOS8L0EnNGYKw_LK_CFIKFRsq-mUWj2L54Aw_1756213650318.jpeg";

export default function About() {
  const benefits = [
    {
      title: "Quality Equipment",
      description: "All equipment maintained to manufacturer specifications with regular inspections.",
      icon: Shield
    },
    {
      title: "Competitive Rates", 
      description: "Fair pricing on rentals and sales with flexible payment options available.",
      icon: Award
    },
    {
      title: "Expert Support",
      description: "Knowledgeable staff ready to help you select the right equipment for your project.",
      icon: Users
    },
    {
      title: "Professional Service",
      description: "Fast delivery, reliable maintenance, and 24/7 emergency support when you need it.",
      icon: Wrench
    }
  ];

  const values = [
    "Reliability - We deliver on our promises",
    "Quality - Only the best-maintained equipment",
    "Service - Customer satisfaction is our priority", 
    "Expertise - Over 15 years of industry experience",
    "Integrity - Honest, transparent business practices"
  ];

  const stats = [
    { number: "15+", label: "Years Experience" },
    { number: "50+", label: "Equipment Units" },
    { number: "500+", label: "Happy Customers" },
    { number: "24/7", label: "Support Available" }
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
            <Badge className="bg-brand-orange text-white px-4 py-2 text-lg font-semibold mb-6">
              ABOUT US
            </Badge>
            <h1 className="text-5xl font-heading font-bold mb-6">
              Small & Mid-Size Equipment Specialists
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              For over 15 years, Tractor Power Pro has been the trusted partner for contractors 
              and businesses across the region, providing reliable equipment solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-brand-dark mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-steel-gray">
                <p>
                  Founded in 2009, Tractor Power Pro began with a simple mission: provide small and 
                  mid-size contractors with access to reliable, well-maintained equipment at fair prices. 
                  What started as a small local operation has grown into the region's trusted equipment 
                  specialist.
                </p>
                <p>
                  We understand that your project's success depends on having the right equipment when 
                  you need it. That's why we've built our reputation on reliability, quality service, 
                  and competitive pricing. Every piece of equipment in our fleet is regularly maintained 
                  and ready to perform when it matters most.
                </p>
                <p>
                  Today, we serve hundreds of satisfied customers across the region, from small landscaping 
                  companies to mid-size construction firms. Our commitment to excellence and customer 
                  satisfaction remains at the heart of everything we do.
                </p>
              </div>
            </div>
            
            <div>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional equipment facility"
                className="rounded-2xl shadow-xl"
                data-testid="story-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} data-testid={`stat-${index}`}>
                <h3 className="text-4xl font-bold text-brand-orange mb-2">{stat.number}</h3>
                <p className="text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-brand-dark mb-4">
              Why Choose Tractor Power Pro?
            </h2>
            <p className="text-xl text-steel-gray max-w-3xl mx-auto">
              We're more than just an equipment rental company. We're your trusted partner 
              in getting the job done right.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-8 bg-white shadow-lg" data-testid={`benefit-card-${index}`}>
                <CardContent className="p-0">
                  <div className="flex items-start">
                    <div className="bg-brand-orange/10 w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <benefit.icon className="h-6 w-6 text-brand-orange" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-bold text-brand-dark mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-steel-gray">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1562804473-28ba60cd4a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional maintenance team"
                className="rounded-2xl shadow-xl"
                data-testid="values-image"
              />
            </div>

            <div>
              <h2 className="text-4xl font-heading font-bold text-brand-dark mb-6">
                Our Values
              </h2>
              <p className="text-xl text-steel-gray mb-8">
                These core principles guide everything we do at Tractor Power Pro.
              </p>
              
              <ul className="space-y-4">
                {values.map((value, index) => (
                  <li key={index} className="flex items-start" data-testid={`value-${index}`}>
                    <CheckCircle className="h-6 w-6 text-brand-orange mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-steel-gray">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
