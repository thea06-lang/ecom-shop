import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";

export default function Hero() {
  const phone = getProductBySlug("iphone-17-pro-max")!;

  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:gap-12 md:py-24 lg:px-8 lg:py-28">
        <div className="animate-fade-in-up flex flex-col items-start gap-6 text-left">
          <span className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted">
            Introducing {phone.name}
          </span>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-foreground">
            Meet the future
            <br /> of mobile.
          </h1>
          <p className="max-w-md text-[clamp(0.95rem,1.5vw,1.125rem)] leading-relaxed text-muted">
            Powerful performance. Brilliant cameras. Designed for everything you do.
          </p>
          <p className="text-sm font-medium text-foreground">
            Starting from <span className="text-lg font-semibold">{formatPrice(phone.price)}</span>
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/products/${phone.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform duration-200 hover:scale-[1.03] active:scale-95"
            >
              Shop Now
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#popular"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="animate-fade-in-up relative mx-auto aspect-square w-full max-w-md [animation-delay:150ms] md:max-w-none">
          <Image
            src={`/products/${phone.slug}-hero.svg`}
            alt={phone.name}
            fill
            priority
            className="object-contain drop-shadow-2xl"
            sizes="(min-width: 768px) 45vw, 90vw"
          />
        </div>
      </div>
    </section>
  );
}
