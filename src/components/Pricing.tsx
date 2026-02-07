import { motion } from "framer-motion";
import { Check, Star, Crown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const packages = [
  {
    name: "Basic",
    icon: Sparkles,
    price: "₹199",
    unit: "per gift",
    description: "Perfect for small gifts and everyday occasions",
    features: [
      "Premium wrapping paper",
      "Ribbon & bow",
      "Gift tag included",
      "Standard presentation",
    ],
    popular: false,
  },
  {
    name: "Premium",
    icon: Star,
    price: "₹499",
    unit: "per gift",
    description: "Ideal for special celebrations and festivals",
    features: [
      "Luxury fabric or artisan paper",
      "Handcrafted embellishments",
      "Custom ribbon styling",
      "Personalized message card",
      "Decorative accessories",
    ],
    popular: true,
  },
  {
    name: "Royal",
    icon: Crown,
    price: "₹999",
    unit: "per gift",
    description: "Ultimate luxury for weddings and special events",
    features: [
      "Exclusive premium materials",
      "Intricate handcrafted designs",
      "Gold/silver foil accents",
      "Fresh flower decoration",
      "Luxury gift box option",
      "Personalized styling",
    ],
    popular: false,
  },
];

const bulkPackages = [
  { quantity: "10-25 gifts", discount: "10% off" },
  { quantity: "26-50 gifts", discount: "15% off" },
  { quantity: "50+ gifts", discount: "20% off" },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-accent uppercase tracking-widest mb-4">
            Our Packages
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Pricing Plans
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect package for your gifting needs. Every gift
            wrapped with love and attention to detail.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-card rounded-2xl p-8 shadow-elegant hover:shadow-gold transition-shadow duration-500 ${
                pkg.popular ? "ring-2 ring-accent scale-105" : ""
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <pkg.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                  {pkg.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {pkg.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-display text-4xl font-bold text-primary">
                    {pkg.price}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {pkg.unit}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={pkg.popular ? "hero" : "heroOutline"}
                className="w-full"
                asChild
              >
                <a href="#contact">Get Started</a>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Bulk Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
            Bulk Order Discounts
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {bulkPackages.map((bulk, index) => (
              <div
                key={index}
                className="bg-secondary px-6 py-3 rounded-full flex items-center gap-3"
              >
                <span className="text-foreground font-medium">
                  {bulk.quantity}
                </span>
                <span className="text-accent font-bold">{bulk.discount}</span>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground mt-6">
            Perfect for corporate events, weddings, and festivals!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
