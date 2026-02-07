import { motion } from "framer-motion";
import { Heart, Award, Users, Clock } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Crafted with Love",
    description: "Every gift we wrap is treated with the utmost care and dedication.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "We use only the finest materials for a luxurious finish.",
  },
  {
    icon: Users,
    title: "Personal Touch",
    description: "Customized designs that reflect your unique style and occasion.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "We respect your time and ensure prompt service every time.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-medium text-accent uppercase tracking-widest mb-4">
              About Us
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              The Art of Gift Presentation
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Matoshri Matri Gift Wrapping Shop was born from a simple belief: the
              way a gift is presented is just as important as the gift itself. We
              transform ordinary moments into extraordinary memories.
            </p>
            <p className="text-muted-foreground mb-8">
              With years of experience in traditional and contemporary gift wrapping,
              we've mastered the art of creating stunning presentations that leave
              lasting impressions. Whether it's a wedding, festival, corporate event,
              or a simple gesture of love, we make every gift special.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-3xl" />
              
              {/* Main card */}
              <div className="relative bg-card rounded-2xl p-8 shadow-elegant">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto rounded-full bg-secondary flex items-center justify-center mb-6">
                    <span className="font-display text-4xl font-bold text-primary">M</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    Matoshri Matri
                  </h3>
                  <p className="text-accent font-medium mb-6">Gift Wrapping Shop</p>
                  
                  <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-border">
                    <div>
                      <p className="font-display text-2xl font-bold text-primary">500+</p>
                      <p className="text-sm text-muted-foreground">Clients</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-primary">1000+</p>
                      <p className="text-sm text-muted-foreground">Gifts</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-primary">5+</p>
                      <p className="text-sm text-muted-foreground">Years</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mt-6 italic">
                    "Making every gift memorable, one wrap at a time."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
