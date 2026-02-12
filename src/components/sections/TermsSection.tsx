export default function TermsSection() {
  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-3xl font-heading font-bold">Terms & Conditions</h1>
      <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-card prose prose-sm max-w-none space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h3 className="font-heading font-semibold text-foreground text-base">Orders & MOQ</h3>
        <p>All orders are subject to the minimum order quantity (MOQ) specified for each product. Custom orders may have different MOQ requirements.</p>
        <h3 className="font-heading font-semibold text-foreground text-base">Production & Delivery</h3>
        <p>Minimum production time is 15 days from order confirmation. Delivery timelines will be communicated at the time of order confirmation.</p>
        <h3 className="font-heading font-semibold text-foreground text-base">Customization</h3>
        <p>Customization options include color themes, branding, message cards, and packaging. Final designs must be approved before production begins.</p>
        <h3 className="font-heading font-semibold text-foreground text-base">Payment</h3>
        <p>Payment terms will be discussed during order confirmation. An advance payment may be required for bulk orders.</p>
      </div>
    </div>
  );
}
