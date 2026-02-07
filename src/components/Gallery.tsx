import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import serviceTraditional from "@/assets/service-traditional.jpg";
import serviceModern from "@/assets/service-modern.jpg";
import serviceCorporate from "@/assets/service-corporate.jpg";
import serviceWedding from "@/assets/service-wedding.jpg";
import heroGifts from "@/assets/hero-gifts.jpg";
import Lightbox from "./Lightbox";

const galleryImages = [
  { src: heroGifts, alt: "Luxury gift collection", span: "col-span-2 row-span-2" },
  { src: serviceTraditional, alt: "Traditional gift wrapping", span: "col-span-1 row-span-1" },
  { src: serviceModern, alt: "Modern minimalist style", span: "col-span-1 row-span-1" },
  { src: serviceCorporate, alt: "Corporate gift packaging", span: "col-span-1 row-span-1" },
  { src: serviceWedding, alt: "Wedding trousseau", span: "col-span-1 row-span-1" },
];

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const goToPrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="gallery" className="py-24 bg-cream-dark">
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
            Our Work
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Gallery of Creations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our artistic gift wrapping creations. Each piece is
            crafted with love and attention to detail. Click any image to view in full screen.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${image.span} relative group overflow-hidden rounded-xl cursor-pointer`}
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-card/80 p-3 rounded-full">
                  <ZoomIn className="w-6 h-6 text-primary" />
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-primary-foreground font-medium">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Follow us for more inspiration and updates
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        images={galleryImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNext={goToNext}
        onPrev={goToPrev}
      />
    </section>
  );
};

export default Gallery;
