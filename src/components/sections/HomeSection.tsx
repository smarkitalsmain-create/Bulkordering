import { useEffect, useState } from "react";
import { Calendar, Clock, Gift, Sparkles } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set target to 15 days from now for demo
    const target = new Date();
    target.setDate(target.getDate() + 12);

    const tick = () => {
      const now = new Date().getTime();
      const diff = target.getTime() - now;
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-3 justify-center">
      {units.map((u) => (
        <div key={u.label} className="bg-card rounded-xl p-3 min-w-[64px] shadow-card text-center">
          <div className="text-2xl font-heading font-bold text-primary">{String(u.value).padStart(2, "0")}</div>
          <div className="text-xs text-muted-foreground">{u.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function HomeSection() {
  const upcomingOccasions = ["Employee Appreciation", "Holi", "Graduation", "Women's Day"];

  return (
    <div className="animate-fade-in space-y-8">
      {/* Hero */}
      <section className="relative rounded-2xl overflow-hidden shadow-soft">
        <img src={heroBanner} alt="MagzME handmade gifting products flat lay" className="w-full h-64 sm:h-80 md:h-96 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary-foreground leading-tight">
            MagzME Bulk Customized Gifting
          </h1>
          <p className="mt-2 text-sm sm:text-base text-primary-foreground/90 max-w-xl font-body">
            Thoughtful, aesthetic & handmade gifts crafted specially for brands, colleges & events.
          </p>
        </div>
      </section>

      {/* Countdown */}
      <section className="bg-card rounded-2xl p-6 sm:p-8 shadow-card text-center space-y-4">
        <div className="flex items-center justify-center gap-2 text-primary">
          <Clock className="h-5 w-5" />
          <h2 className="text-xl font-heading font-semibold">Women's Day Bulk Orders Closing Soon</h2>
        </div>
        <p className="text-sm text-muted-foreground">Minimum production time required: 15 days</p>
        <CountdownTimer />
      </section>

      {/* Upcoming Occasions */}
      <section className="bg-card rounded-2xl p-6 sm:p-8 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-heading font-semibold">Coming Next Month</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {upcomingOccasions.map((occ) => (
            <div key={occ} className="flex items-center gap-2 bg-blush/50 rounded-xl px-4 py-3">
              <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
              <span className="text-sm font-medium">{occ}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
