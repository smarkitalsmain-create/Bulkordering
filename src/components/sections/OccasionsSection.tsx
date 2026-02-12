import { Gift, PartyPopper, GraduationCap, Briefcase } from "lucide-react";

const occasions = [
  { title: "Women's Day Gifting", icon: Gift, color: "bg-primary/10" },
  { title: "Corporate Events", icon: Briefcase, color: "bg-accent/20" },
  { title: "College Fests", icon: GraduationCap, color: "bg-secondary" },
  { title: "Employee Welcome Kits", icon: PartyPopper, color: "bg-blush/60" },
];

interface Props {
  onNavigate: (section: string) => void;
}

export default function OccasionsSection({ onNavigate }: Props) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold">Occasions</h1>
        <p className="text-muted-foreground mt-1">Curated gifting solutions for every milestone</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {occasions.map((occ) => (
          <div
            key={occ.title}
            className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-all duration-300 cursor-pointer"
          >
            <div className={`w-14 h-14 rounded-xl ${occ.color} flex items-center justify-center mb-4`}>
              <occ.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-heading font-semibold mb-3">{occ.title}</h3>
            <button
              onClick={() => onNavigate("products")}
              className="text-sm font-medium text-primary hover:underline"
            >
              View Products →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
