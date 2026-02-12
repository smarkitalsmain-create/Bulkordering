import { useState } from "react";
import { AppSidebar, MobileHeader } from "@/components/AppSidebar";
import HomeSection from "@/components/sections/HomeSection";
import OccasionsSection from "@/components/sections/OccasionsSection";
import WhatWeOfferSection from "@/components/sections/WhatWeOfferSection";
import ProductsSection from "@/components/sections/ProductsSection";
import ProductDetail from "@/components/sections/ProductDetail";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import PrivacySection from "@/components/sections/PrivacySection";
import TermsSection from "@/components/sections/TermsSection";
import EnquiryModal from "@/components/EnquiryModal";
import { type Product } from "@/data/products";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [enquiry, setEnquiry] = useState<{ product: Product; type: string } | null>(null);

  const navigate = (id: string) => {
    setActiveSection(id);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderSection = () => {
    if (selectedProduct) {
      return (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onEnquiry={(product, type) => setEnquiry({ product, type })}
        />
      );
    }

    switch (activeSection) {
      case "home": return <HomeSection />;
      case "occasions": return <OccasionsSection onNavigate={navigate} />;
      case "what-we-offer": return <WhatWeOfferSection />;
      case "products": return <ProductsSection onViewProduct={handleViewProduct} />;
      case "how-it-works": return <HowItWorksSection />;
      case "who-we-are": return <WhoWeAreSection />;
      case "testimonials": return <TestimonialsSection />;
      case "contact": return <ContactSection />;
      case "privacy": return <PrivacySection />;
      case "terms": return <TermsSection />;
      default: return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row w-full">
      <AppSidebar
        activeSection={activeSection}
        onNavigate={navigate}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <MobileHeader onMenuOpen={() => setMobileOpen(true)} />

      <main className="flex-1 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {renderSection()}
        </div>
      </main>

      {enquiry && (
        <EnquiryModal
          product={enquiry.product}
          type={enquiry.type}
          onClose={() => setEnquiry(null)}
        />
      )}
    </div>
  );
};

export default Index;
