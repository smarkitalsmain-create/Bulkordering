import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "HR Manager, TechCorp",
    text: "MagzME created 200+ welcome kits for our new joiners. The quality and packaging was beyond our expectations!",
  },
  {
    name: "Ananya Verma",
    role: "Event Coordinator, Delhi University",
    text: "We ordered crochet bouquets for our annual fest. The students absolutely loved them. Will definitely order again!",
  },
  {
    name: "Rahul Mehta",
    role: "Founder, GreenLeaf Startup",
    text: "The custom scented candles with our branding were a hit at our corporate event. Professional and timely delivery.",
  },
];

export default function TestimonialsSection() {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold">Testimonials</h1>
        <p className="text-muted-foreground mt-1">What our clients say about us</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-card rounded-2xl p-6 shadow-card space-y-4">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm leading-relaxed italic">"{t.text}"</p>
            <div>
              <div className="font-heading font-semibold text-sm">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
