import { useState } from "react";
import { X, Send } from "lucide-react";
import { type Product } from "@/data/products";
import { toast } from "sonner";

interface Props {
  product: Product;
  type: string;
  onClose: () => void;
}

const defaultMessage =
  "Hello MagzME Team, I would like to know more details about this product for bulk ordering. Please share pricing, customization options, and sample process.";

export default function EnquiryModal({ product, type, onClose }: Props) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    position: "",
    company: "",
    message: `${defaultMessage}\n\nProduct: ${product.name}\nEnquiry type: ${type === "sample" ? "Request Sample" : "Get More Details"}`,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      toast.error("Please fill in required fields");
      return;
    }
    toast.success("Enquiry sent! Our team will contact you within 24 hours.");
    onClose();
  };

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-2xl shadow-soft w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-card rounded-t-2xl flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="font-heading font-semibold text-lg">
              {type === "sample" ? "Request Sample" : "Get More Details"}
            </h2>
            <p className="text-xs text-muted-foreground">{product.name}</p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {[
            { key: "name", label: "Name *", type: "text", placeholder: "Your full name" },
            { key: "phone", label: "Phone Number *", type: "tel", placeholder: "+91 XXXXX XXXXX" },
            { key: "email", label: "Email *", type: "email", placeholder: "you@company.com" },
            { key: "position", label: "Position", type: "text", placeholder: "e.g. HR Manager" },
            { key: "company", label: "Company / College Name", type: "text", placeholder: "Organization name" },
          ].map((field) => (
            <div key={field.key}>
              <label className="text-sm font-medium mb-1.5 block">{field.label}</label>
              <input
                type={field.type}
                value={form[field.key as keyof typeof form]}
                onChange={(e) => update(field.key, e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                placeholder={field.placeholder}
              />
            </div>
          ))}

          <div>
            <label className="text-sm font-medium mb-1.5 block">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              rows={4}
              className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Send className="h-4 w-4" /> Submit Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}
