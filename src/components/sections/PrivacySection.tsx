export default function PrivacySection() {
  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-3xl font-heading font-bold">Privacy Policy</h1>
      <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-card prose prose-sm max-w-none space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>At MagzME, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your information.</p>
        <h3 className="font-heading font-semibold text-foreground text-base">Information We Collect</h3>
        <p>We collect personal details such as name, email, phone number, and company name when you submit an enquiry or contact form.</p>
        <h3 className="font-heading font-semibold text-foreground text-base">How We Use Information</h3>
        <p>Your information is used solely to respond to enquiries, process orders, and provide relevant updates about our services.</p>
        <h3 className="font-heading font-semibold text-foreground text-base">Data Protection</h3>
        <p>We do not share your personal information with third parties. All data is stored securely and handled with care.</p>
      </div>
    </div>
  );
}
