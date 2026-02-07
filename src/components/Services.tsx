import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import serviceTraditional from "@/assets/service-traditional.jpg";
import serviceModern from "@/assets/service-modern.jpg";
import serviceCorporate from "@/assets/service-corporate.jpg";
import serviceWedding from "@/assets/service-wedding.jpg";

const services = [
  {
    title: "Traditional Elegance",
    description:
      "Classic Indian-style gift wrapping with rich fabrics, intricate ribbons, and traditional motifs perfect for festivals and celebrations.",
    image: serviceTraditional,
    features: ["Premium materials", "Traditional designs", "Custom embellishments"],
  },
  {
    title: "Modern Minimalist",
    description:
      "Clean, contemporary wrapping with sophisticated color palettes and elegant simplicity for the modern aesthetic.",
    image: serviceModern,
    features: ["Sleek designs", "Eco-friendly options", "Personalized touches"],
  },
  {
    title: "Corporate Gifting",
    description:
      "Professional gift wrapping solutions for businesses, events, and corporate occasions with branding options.",
    image: serviceCorporate,
    features: ["Bulk orders", "Custom branding", "Delivery available"],
  },
  {
    title: "Wedding Trousseau",
    description:
      "Exquisite bridal gift presentation with traditional saree packaging, jewelry boxes, and complete trousseau services.",
    image: serviceWedding,
    features: ["Bridal packages", "Trousseau styling", "Luxury presentation"],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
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
            What We Offer
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Our Premium Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From traditional celebrations to modern occasions, we have the perfect
            wrapping solution for every gift and every moment.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-elegant hover:shadow-gold transition-shadow duration-500"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  className="group/btn p-0 h-auto text-primary hover:text-accent"
                  asChild
                >
                  <a href="#contact">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Can't find what you're looking for? We offer custom solutions too!
          </p>
          <Button variant="hero" size="xl" asChild>
            <a href="#contact">Request Custom Quote</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
