import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background">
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
            Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Contact Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to make your gifts unforgettable? Get in touch with us today
            for a free consultation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-card rounded-2xl p-8 shadow-elegant">
              <h3 className="font-display text-2xl font-bold text-foreground mb-8">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <a
                  href="tel:9561872645"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                    <Phone className="w-6 h-6 text-primary group-hover:text-burgundy-dark" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="text-2xl font-display font-bold text-primary">
                      9561872645
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Call us for inquiries
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Location</p>
                    <p className="text-muted-foreground">
                      Matoshri Matri Gift Wrapping Shop
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Visit us for in-person consultations
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Working Hours</p>
                    <p className="text-muted-foreground">
                      Monday - Saturday: 10:00 AM - 8:00 PM
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Sunday: By appointment only
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-muted-foreground mb-4">
                  Ready to discuss your requirements?
                </p>
                <Button variant="hero" size="xl" className="w-full" asChild>
                  <a href="tel:9561872645">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now: 9561872645
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Quick Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-primary rounded-2xl p-8 text-primary-foreground">
              <h3 className="font-display text-2xl font-bold mb-6">
                Quick Inquiry
              </h3>
              <p className="opacity-80 mb-8">
                Have questions? Fill out the form below and we'll get back to you
                as soon as possible.
              </p>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 opacity-80">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 opacity-80">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 opacity-80">
                    Service Required
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground focus:outline-none focus:border-accent transition-colors">
                    <option value="" className="text-foreground">Select a service</option>
                    <option value="traditional" className="text-foreground">Traditional Wrapping</option>
                    <option value="modern" className="text-foreground">Modern Minimalist</option>
                    <option value="corporate" className="text-foreground">Corporate Gifting</option>
                    <option value="wedding" className="text-foreground">Wedding Trousseau</option>
                    <option value="custom" className="text-foreground">Custom Order</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 opacity-80">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                <Button variant="gold" size="xl" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  Send Inquiry
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
