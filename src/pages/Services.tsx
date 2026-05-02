import { Link } from "react-router-dom";
import { Video, Building2, TestTube, Package, ArrowRight, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "teleconsultation",
    icon: Video,
    title: "Teleconsultation",
    description: "Connect with doctors through secure video calls from anywhere, anytime.",
    features: [
      "24/7 availability",
      "100% secure and private",
      "Instant prescriptions",
      "Follow-up support",
    ],
    price: "Starting from $50",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "in-clinic",
    icon: Building2,
    title: "In-Clinic Visit",
    description: "Book appointments for in-person consultations at our medical centers.",
    features: [
      "Physical examination",
      "On-site diagnostics",
      "Specialist consultations",
      "Emergency care",
    ],
    price: "Starting from $100",
    color: "bg-green-100 text-green-600",
  },
  {
    id: "lab-tests",
    icon: TestTube,
    title: "Lab Tests",
    description: "Comprehensive diagnostic tests with home sample collection available.",
    features: [
      "Home sample collection",
      "Quick results (24-48 hrs)",
      "Digital reports",
      "Expert analysis",
    ],
    price: "Starting from $30",
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: "health-packages",
    icon: Package,
    title: "Health Packages",
    description: "Complete health checkup packages tailored for different age groups and needs.",
    features: [
      "Full body checkup",
      "Cardiac screening",
      "Diabetes screening",
      "Cancer screening",
    ],
    price: "Starting from $199",
    color: "bg-orange-100 text-orange-600",
  },
];

const healthPackages = [
  {
    name: "Basic Health Checkup",
    tests: 35,
    price: 199,
    popular: false,
  },
  {
    name: "Comprehensive Health Checkup",
    tests: 65,
    price: 399,
    popular: true,
  },
  {
    name: "Executive Health Checkup",
    tests: 90,
    price: 599,
    popular: false,
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-hero py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive healthcare services designed to meet all your medical needs 
            with convenience and excellence.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="card-hover p-8">
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <service.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-heading font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="w-5 h-5 text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center justify-between pt-6 border-t">
                  <span className="text-lg font-semibold">{service.price}</span>
                  <Button className="bg-gradient-primary hover:opacity-90">
                    Book Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Packages */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Health Packages</h2>
            <p className="section-subtitle mx-auto">
              Choose from our specially designed health packages for comprehensive care.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {healthPackages.map((pkg, i) => (
              <div
                key={i}
                className={`card-hover p-6 relative ${
                  pkg.popular ? "ring-2 ring-primary" : ""
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground text-xs px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-heading font-semibold text-xl mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground mb-4">{pkg.tests} Tests Included</p>
                <div className="text-3xl font-bold mb-6">${pkg.price}</div>
                <Button
                  className={`w-full ${
                    pkg.popular
                      ? "bg-gradient-primary hover:opacity-90"
                      : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  Book Package
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
