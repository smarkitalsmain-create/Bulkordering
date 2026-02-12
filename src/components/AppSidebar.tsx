import {
  Home,
  Gift,
  Sparkles,
  ShoppingBag,
  Settings,
  Users,
  Star,
  Mail,
  Shield,
  FileText,
  User,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "occasions", label: "Occasions", icon: Gift },
  { id: "what-we-offer", label: "What We Offer", icon: Sparkles },
  { id: "products", label: "See Products", icon: ShoppingBag },
  { id: "how-it-works", label: "How It Works", icon: Settings },
  { id: "who-we-are", label: "Who We Are", icon: Users },
  { id: "testimonials", label: "Testimonials", icon: Star },
  { id: "contact", label: "Contact Us", icon: Mail },
  { id: "privacy", label: "Privacy Policy", icon: Shield },
  { id: "terms", label: "Terms & Conditions", icon: FileText },
];

interface AppSidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function AppSidebar({ activeSection, onNavigate, mobileOpen, onMobileClose }: AppSidebarProps) {
  const handleClick = (id: string) => {
    onNavigate(id);
    onMobileClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-heading font-bold text-gradient-pink">MagzME</h1>
            <button onClick={onMobileClose} className="lg:hidden text-sidebar-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Bulk Customized Gifting</p>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-all duration-200 mb-0.5",
                activeSection === item.id
                  ? "bg-sidebar-accent text-sidebar-primary font-medium"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom login */}
        <div className="p-4 border-t border-sidebar-border">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors">
            <User className="h-4 w-4" />
            <span>Login / Profile</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export function MobileHeader({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-sidebar border-b border-sidebar-border lg:hidden">
      <button onClick={onMenuOpen}>
        <Menu className="h-6 w-6 text-sidebar-foreground" />
      </button>
      <h1 className="text-xl font-heading font-bold text-gradient-pink">MagzME</h1>
      <div className="w-6" />
    </header>
  );
}
