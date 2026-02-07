import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How far in advance should I place my order?",
    answer:
      "For single gifts, we can usually accommodate same-day or next-day orders. For bulk orders, weddings, or special events, we recommend placing your order at least 1-2 weeks in advance to ensure the best quality and availability.",
  },
  {
    question: "Do you offer pickup and delivery services?",
    answer:
      "Yes! We offer both pickup from our location and delivery services within the city. Delivery charges may apply based on location and order size. Contact us for specific delivery options in your area.",
  },
  {
    question: "Can I provide my own wrapping materials?",
    answer:
      "Absolutely! If you have special wrapping paper, fabric, or decorations you'd like us to use, we're happy to work with your materials. Just let us know in advance so we can plan accordingly.",
  },
  {
    question: "What sizes of gifts can you wrap?",
    answer:
      "We can wrap gifts of all sizes - from small jewelry boxes to large appliances. We also specialize in uniquely shaped items that are typically difficult to wrap. No gift is too big or too small!",
  },
  {
    question: "Do you offer corporate branding on gift wrapping?",
    answer:
      "Yes! For corporate clients, we offer custom branding options including logo ribbons, branded tags, custom color schemes, and personalized packaging solutions. Contact us for a custom quote.",
  },
  {
    question: "What is your cancellation and refund policy?",
    answer:
      "Orders can be cancelled up to 24 hours before the scheduled completion date for a full refund. Custom material orders may be subject to partial refund based on materials already purchased. Please contact us directly for specific situations.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-cream-dark">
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
            Have Questions?
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our services, ordering
            process, and more.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl px-6 border-none shadow-elegant"
              >
                <AccordionTrigger className="text-left font-display text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Still have questions?{" "}
            <a
              href="#contact"
              className="text-primary hover:text-accent font-medium transition-colors"
            >
              Contact us directly
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
