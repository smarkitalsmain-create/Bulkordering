import { ShoppingBag, Palette, Hash, Factory, Truck } from "lucide-react";

const steps = [
  { icon: ShoppingBag, title: "Choose Product", desc: "Browse our handmade catalog" },
  { icon: Palette, title: "Share Customization", desc: "Colors, branding & packaging" },
  { icon: Hash, title: "Confirm Quantity", desc: "MOQ-based bulk ordering" },
  { icon: Factory, title: "Production", desc: "Minimum 15 days crafting" },
  { icon: Truck, title: "Delivery", desc: "Safe & aesthetic packaging" },
];

export default function HowItWorksSection() {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold">How It Works</h1>
        <p className="text-muted-foreground mt-1">Simple 5-step process from order to delivery</p>
      </div>

      <div className="space-y-4">
        {steps.map((step, i) => (
          <div key={step.title} className="flex items-start gap-4 bg-card rounded-2xl p-5 shadow-card">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <step.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-primary bg-blush/60 px-2 py-0.5 rounded-full">
                  Step {i + 1}
                </span>
                <h3 className="font-heading font-semibold">{step.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
