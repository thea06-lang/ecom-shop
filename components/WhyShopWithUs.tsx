import { Truck, ShieldCheck, RotateCcw, BadgeCheck } from "lucide-react";

const ITEMS = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free delivery on qualifying orders.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description: "Safe and reliable shopping experience.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Simple return process.",
  },
  {
    icon: BadgeCheck,
    title: "Official Warranty",
    description: "Warranty available for supported products.",
  },
];

export default function WhyShopWithUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex flex-col items-start gap-3 rounded-3xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Icon size={20} strokeWidth={1.75} />
            </div>
            <p className="font-semibold text-foreground">{title}</p>
            <p className="text-sm text-muted">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
