import { createFileRoute } from "@tanstack/react-router";
import logoAsset from "@/assets/logo.png.asset.json";
import storefrontAsset from "@/assets/storefront.png.asset.json";
import heroImg from "@/assets/hero-breakfast.jpg";
import idliImg from "@/assets/idli.jpg";
import dosaImg from "@/assets/dosa.jpg";
import vadaImg from "@/assets/vada.jpg";
import coffeeImg from "@/assets/coffee.jpg";
import { MapPin, Clock, Phone, Leaf, Baby, Coffee, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shree Venkateshwara Idli Gruh — Authentic South Indian Breakfast in Narhe, Pune" },
      { name: "description", content: "Soft idlis, crispy dosas, hot filter coffee & traditional South Indian breakfast in Narhe, Pune. Fresh, affordable, family-friendly. Open till 9 PM." },
      { property: "og:title", content: "Shree Venkateshwara Idli Gruh — South Indian Breakfast, Narhe" },
      { property: "og:description", content: "Start your day the South Indian way — idli, dosa, vada & filter coffee in Narhe, Pune." },
      { property: "og:type", content: "restaurant" },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Index,
});

const menu = [
  { name: "Soft Idli", desc: "Steamed rice cakes, served with sambar & chutney", img: idliImg },
  { name: "Crispy Dosa", desc: "Golden, paper-thin & made fresh on the tava", img: dosaImg },
  { name: "Medu Vada", desc: "Crunchy lentil donuts, hot from the pan", img: vadaImg },
  { name: "Filter Coffee", desc: "Frothy South Indian coffee in steel davara", img: coffeeImg },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Shree Venkateshwara Idli Gruh logo" className="h-10 w-10 rounded-full object-contain bg-white ring-1 ring-border" />
            <span className="font-display font-semibold leading-tight">
              <span className="block text-sm">Shree Venkateshwara</span>
              <span className="block text-[11px] text-muted-foreground -mt-0.5">Idli Gruh · Narhe</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a href="#menu" className="hover:text-primary transition">Menu</a>
            <a href="#about" className="hover:text-primary transition">About</a>
            <a href="#visit" className="hover:text-primary transition">Visit</a>
          </nav>
          <a href="#visit" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] hover:opacity-90 transition">
            <MapPin className="h-4 w-4" /> Directions
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-warm)" }} />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full blur-3xl opacity-40" style={{ background: "var(--gradient-saffron)" }} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Star className="h-3.5 w-3.5 fill-primary" /> 5.0 on Google · Narhe, Pune
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-display font-semibold tracking-tight">
              Start your day the <span className="italic" style={{ color: "var(--color-primary)" }}>South Indian</span> way.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Soft idlis, crispy dosas, hot sambar and frothy filter coffee — made fresh every morning at <strong className="text-foreground">Shree Venkateshwara Idli Gruh</strong>, Narhe.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-warm)] hover:scale-[1.02] transition">
                View the menu
              </a>
              <a href="#visit" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:border-primary transition">
                <Clock className="h-4 w-4" /> Open till 9 PM
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Leaf className="h-4 w-4 text-secondary" /> Pure Veg</span>
              <span className="inline-flex items-center gap-2"><Baby className="h-4 w-4 text-secondary" /> Kids' Menu</span>
              <span className="inline-flex items-center gap-2"><Coffee className="h-4 w-4 text-secondary" /> Filter Coffee</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-30" style={{ background: "var(--gradient-saffron)" }} />
            <img
              src={heroImg}
              alt="South Indian breakfast — idli, dosa, sambar, chutneys and filter coffee on a banana leaf"
              width={1536}
              height={1024}
              className="relative rounded-[2rem] shadow-[var(--shadow-warm)] ring-1 ring-border object-cover w-full"
            />
            <div className="absolute -bottom-5 -left-5 bg-card rounded-2xl px-4 py-3 shadow-[var(--shadow-soft)] border border-border">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-sm font-semibold">5.0</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">Loved by locals in Narhe</p>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our Menu</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-display font-semibold">Made fresh, served hot.</h2>
            </div>
            <p className="text-muted-foreground max-w-md">A taste of traditional South Indian breakfast — simple, soulful and always satisfying.</p>
          </div>

          {/* Featured items with images */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menu.map((item) => (
              <article key={item.name} className="group rounded-2xl bg-card border border-border overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    width={768}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{item.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Full categorized menu */}
          <div className="mt-16 grid md:grid-cols-2 gap-10">
            <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-[var(--shadow-soft)]">
              <h3 className="font-display text-2xl font-semibold flex items-center gap-2">
                <Coffee className="h-5 w-5 text-primary" /> Breakfast & Brunch
              </h3>
              <ul className="mt-5 space-y-3 text-foreground">
                {[
                  "Idli Sambar",
                  "Idli Vada Sambar",
                  "Masala Dosa",
                  "Ghee Podi Dosa",
                  "Ghee Podi Idli",
                  "Sada Dosa",
                  "Uttapam",
                  "Poha",
                  "Shira",
                  "Upma",
                  "Vada Sambar",
                  "Vada Pav",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-[var(--shadow-soft)]">
              <h3 className="font-display text-2xl font-semibold flex items-center gap-2">
                <Coffee className="h-5 w-5 text-primary" /> Drinks
              </h3>
              <ul className="mt-5 space-y-3 text-foreground">
                {["Tea", "Hot Coffee", "Cold Coffee"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">
                Ask in store for today's specials and seasonal offerings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 md:py-28 bg-secondary/5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <img
              src={storefrontAsset.url}
              alt="Shree Venkateshwara Idli Gruh storefront in Narhe, Pune"
              loading="lazy"
              className="rounded-[2rem] shadow-[var(--shadow-warm)] ring-1 ring-border object-cover w-full"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">About us</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-semibold">A warm corner of South India in Narhe.</h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              At Shree Venkateshwara Idli Gruh, every plate is made with love and the recipes our families have trusted for generations. Clean kitchens, fresh batter every morning and the calm of a peaceful South Indian breakfast — that's our promise.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether it's a quick bite before work or a relaxed Sunday meal with family, we'd love to serve you. ☕😋
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "5.0★", v: "Google rating" },
                { k: "Fresh", v: "Daily batter" },
                { k: "Veg", v: "100% pure" },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl bg-card border border-border p-4 text-center">
                  <div className="font-display text-2xl font-semibold text-primary">{s.k}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="rounded-3xl p-8 sm:p-10 text-primary-foreground relative overflow-hidden" style={{ background: "var(--gradient-saffron)" }}>
              <p className="text-sm font-semibold uppercase tracking-widest opacity-90">Visit us</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-display font-semibold">Come hungry. Leave happy.</h2>

              <ul className="mt-8 space-y-5">
                <li className="flex gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="opacity-95 text-sm leading-relaxed">Zeal College Chowk, Narhe Rd, Mokarwadi, Narhe, Pune, Maharashtra 411041</div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Hours</div>
                    <div className="opacity-95 text-sm">Open daily · Closes 9:00 PM</div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="opacity-95 text-sm">Coming soon</div>
                  </div>
                </li>
              </ul>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Shree+Venkateshwara+Idli+Gruh+Narhe+Pune"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-[var(--shadow-soft)] hover:scale-[1.02] transition"
              >
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
            </div>

            <div className="rounded-3xl overflow-hidden border border-border min-h-[360px] bg-muted">
              <iframe
                title="Shree Venkateshwara Idli Gruh location map"
                src="https://www.google.com/maps?q=Zeal+College+Chowk,+Narhe+Rd,+Mokarwadi,+Narhe,+Pune,+Maharashtra+411041&output=embed"
                className="w-full h-full min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 bg-card">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Logo" className="h-9 w-9 rounded-full object-contain bg-white ring-1 ring-border" />
            <div className="text-sm">
              <div className="font-semibold">Shree Venkateshwara Idli Gruh</div>
              <div className="text-muted-foreground text-xs">Narhe, Pune · South Indian Breakfast</div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Shree Venkateshwara Idli Gruh. Made with love.</p>
        </div>
      </footer>
    </div>
  );
}
