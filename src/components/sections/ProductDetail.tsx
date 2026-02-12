import { type Product } from "@/data/products";
import { ArrowLeft, Palette, Tag, MessageSquare, Package2, Paintbrush } from "lucide-react";

const customizations = [
  { label: "Color theme", icon: Palette },
  { label: "Brand logo/tag", icon: Tag },
  { label: "Message card", icon: MessageSquare },
  { label: "Packaging style", icon: Package2 },
  { label: "Can be made as per your reference", icon: Paintbrush },
];

interface Props {
  product: Product;
  onBack: () => void;
  onEnquiry: (product: Product, type: string) => void;
}

export default function ProductDetail({ product, onBack, onEnquiry }: Props) {
  return (
    <div className="animate-fade-in space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden shadow-card">
          <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
        </div>

        {/* Details */}
        <div className="space-y-5">
          <h1 className="text-3xl font-heading font-bold">{product.name}</h1>
          <p className="text-muted-foreground">{product.description}</p>

          <div className="flex gap-6">
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">MOQ</div>
              <div className="font-semibold">{product.moq}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Starting Price</div>
              <div className="font-semibold text-primary">{product.price}</div>
            </div>
          </div>

          {/* Customization */}
          <div className="bg-card rounded-2xl p-5 shadow-card space-y-3">
            <h3 className="font-heading font-semibold">Customization Available</h3>
            {customizations.map((c) => (
              <div key={c.label} className="flex items-center gap-3 text-sm">
                <c.icon className="h-4 w-4 text-primary flex-shrink-0" />
                <span>{c.label}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onEnquiry(product, "details")}
              className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Get More Details
            </button>
            <button
              onClick={() => onEnquiry(product, "sample")}
              className="flex-1 py-3 rounded-xl border-2 border-primary text-primary font-medium hover:bg-primary/5 transition-colors"
            >
              Request Sample
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
