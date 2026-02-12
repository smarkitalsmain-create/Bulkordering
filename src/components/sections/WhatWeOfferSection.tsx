import { Check } from "lucide-react";

const offerings = [
  "Bulk production for companies & colleges",
  "Custom branding available",
  "Aesthetic packaging",
  "Handmade products",
  "Can be made as per client reference",
  "MOQ-based production",
];

export default function WhatWeOfferSection() {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold">What We Offer</h1>
        <p className="text-muted-foreground mt-1">We specialize in bulk handmade customized gifting.</p>
      </div>

      <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-card space-y-4">
        {offerings.map((item) => (
          <div key={item} className="flex items-start gap-3">
            <div className="mt-0.5 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Check className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="text-sm sm:text-base">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
