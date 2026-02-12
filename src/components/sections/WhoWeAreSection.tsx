import { Heart } from "lucide-react";

export default function WhoWeAreSection() {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold">Who We Are</h1>
      </div>

      <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-card space-y-4">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
          <Heart className="h-7 w-7 text-primary" />
        </div>
        <p className="text-lg leading-relaxed">
          <span className="font-heading font-semibold text-gradient-pink">MagzME</span> is a creative
          gifting studio focused on handmade, aesthetic and customized bulk gifting solutions. We help
          brands, colleges and events create memorable gifting experiences.
        </p>
        <p className="text-muted-foreground">
          Every product is crafted with love, designed to reflect your brand's identity, and delivered
          with care. We believe gifts should tell a story — your story.
        </p>
      </div>
    </div>
  );
}
