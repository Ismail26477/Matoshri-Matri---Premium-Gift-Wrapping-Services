import { Gift, Phone, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
              <Gift className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-primary-foreground">
                Matoshri Matri
              </h3>
              <p className="text-sm text-primary-foreground/70">
                Gift Wrapping Shop
              </p>
            </div>
          </div>

          {/* Phone */}
          <a
            href="tel:9561872645"
            className="flex items-center gap-2 text-primary-foreground hover:text-accent transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="text-lg font-medium">9561872645</span>
          </a>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-primary-foreground/70 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-accent fill-accent" />
            <span>© 2025 Matoshri Matri</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/10 mt-8 pt-8">
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/70">
            <a href="#home" className="hover:text-primary-foreground transition-colors">
              Home
            </a>
            <a href="#services" className="hover:text-primary-foreground transition-colors">
              Services
            </a>
            <a href="#gallery" className="hover:text-primary-foreground transition-colors">
              Gallery
            </a>
            <a href="#about" className="hover:text-primary-foreground transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-primary-foreground transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
