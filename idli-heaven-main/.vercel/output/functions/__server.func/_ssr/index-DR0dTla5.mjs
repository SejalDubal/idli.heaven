import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { h as heroImg } from "./router-BPSN7ekj.mjs";
import { M as MapPin, S as Star, C as Clock, L as Leaf, B as Baby, a as Coffee, P as Phone } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const url$1 = "/__l5e/assets-v1/aa969b13-3cc9-4851-86c0-7264c1dcc092/logo.png";
const logoAsset = {
  url: url$1
};
const url = "/__l5e/assets-v1/288566ee-34c4-48ce-9a1e-edfbdae9edaf/storefront.png";
const storefrontAsset = {
  url
};
const idliImg = "/assets/idli-CyNlGIrw.jpg";
const dosaImg = "/assets/dosa-CpDQCqu4.jpg";
const vadaImg = "/assets/vada-D_k1orz2.jpg";
const coffeeImg = "/assets/coffee-CVfqdiIJ.jpg";
const menu = [{
  name: "Soft Idli",
  desc: "Steamed rice cakes, served with sambar & chutney",
  img: idliImg
}, {
  name: "Crispy Dosa",
  desc: "Golden, paper-thin & made fresh on the tava",
  img: dosaImg
}, {
  name: "Medu Vada",
  desc: "Crunchy lentil donuts, hot from the pan",
  img: vadaImg
}, {
  name: "Filter Coffee",
  desc: "Frothy South Indian coffee in steel davara",
  img: coffeeImg
}];
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#top", className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoAsset.url, alt: "Shree Venkateshwara Idli Gruh logo", className: "h-10 w-10 rounded-full object-contain bg-white ring-1 ring-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-semibold leading-tight", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm", children: "Shree Venkateshwara" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[11px] text-muted-foreground -mt-0.5", children: "Idli Gruh · Narhe" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden md:flex items-center gap-7 text-sm font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#menu", className: "hover:text-primary transition", children: "Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#about", className: "hover:text-primary transition", children: "About" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#visit", className: "hover:text-primary transition", children: "Visit" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#visit", className: "inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] hover:opacity-90 transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4" }),
        " Directions"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10", style: {
        background: "var(--gradient-warm)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-24 -right-24 h-96 w-96 rounded-full blur-3xl opacity-40", style: {
        background: "var(--gradient-saffron)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-28 grid md:grid-cols-2 gap-10 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5 fill-primary" }),
            " 5.0 on Google · Narhe, Pune"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 text-4xl sm:text-5xl md:text-6xl font-display font-semibold tracking-tight", children: [
            "Start your day the ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", style: {
              color: "var(--color-primary)"
            }, children: "South Indian" }),
            " way."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 text-lg text-muted-foreground max-w-xl", children: [
            "Soft idlis, crispy dosas, hot sambar and frothy filter coffee — made fresh every morning at ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Shree Venkateshwara Idli Gruh" }),
            ", Narhe."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#menu", className: "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-warm)] hover:scale-[1.02] transition", children: "View the menu" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#visit", className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:border-primary transition", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
              " Open till 9 PM"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center gap-6 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "h-4 w-4 text-secondary" }),
              " Pure Veg"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Baby, { className: "h-4 w-4 text-secondary" }),
              " Kids' Menu"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Coffee, { className: "h-4 w-4 text-secondary" }),
              " Filter Coffee"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-4 rounded-[2rem] blur-2xl opacity-30", style: {
            background: "var(--gradient-saffron)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroImg, alt: "South Indian breakfast — idli, dosa, sambar, chutneys and filter coffee on a banana leaf", width: 1536, height: 1024, className: "relative rounded-[2rem] shadow-[var(--shadow-warm)] ring-1 ring-border object-cover w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-5 -left-5 bg-card rounded-2xl px-4 py-3 shadow-[var(--shadow-soft)] border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", children: Array.from({
                length: 5
              }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-accent text-accent" }, i)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "5.0" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Loved by locals in Narhe" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "menu", className: "py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between flex-wrap gap-4 mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold uppercase tracking-widest text-primary", children: "Our Menu" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-3xl sm:text-4xl font-display font-semibold", children: "Made fresh, served hot." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md", children: "A taste of traditional South Indian breakfast — simple, soulful and always satisfying." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: menu.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group rounded-2xl bg-card border border-border overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.img, alt: item.name, width: 768, height: 768, loading: "lazy", className: "h-full w-full object-cover group-hover:scale-105 transition duration-500" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: item.desc })
        ] })
      ] }, item.name)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 grid md:grid-cols-2 gap-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-[var(--shadow-soft)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-2xl font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coffee, { className: "h-5 w-5 text-primary" }),
            " Breakfast & Brunch"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 space-y-3 text-foreground", children: ["Idli Sambar", "Idli Vada Sambar", "Masala Dosa", "Ghee Podi Dosa", "Ghee Podi Idli", "Sada Dosa", "Uttapam", "Poha", "Shira", "Upma", "Vada Sambar", "Vada Pav"].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: item })
          ] }, item)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-[var(--shadow-soft)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-2xl font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coffee, { className: "h-5 w-5 text-primary" }),
            " Drinks"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 space-y-3 text-foreground", children: ["Tea", "Hot Coffee", "Cold Coffee"].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: item })
          ] }, item)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm text-muted-foreground", children: "Ask in store for today's specials and seasonal offerings." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "py-20 md:py-28 bg-secondary/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative order-2 md:order-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: storefrontAsset.url, alt: "Shree Venkateshwara Idli Gruh storefront in Narhe, Pune", loading: "lazy", className: "rounded-[2rem] shadow-[var(--shadow-warm)] ring-1 ring-border object-cover w-full" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "order-1 md:order-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold uppercase tracking-widest text-primary", children: "About us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-3xl sm:text-4xl font-display font-semibold", children: "A warm corner of South India in Narhe." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground text-lg leading-relaxed", children: "At Shree Venkateshwara Idli Gruh, every plate is made with love and the recipes our families have trusted for generations. Clean kitchens, fresh batter every morning and the calm of a peaceful South Indian breakfast — that's our promise." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: "Whether it's a quick bite before work or a relaxed Sunday meal with family, we'd love to serve you. ☕😋" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-3 gap-4", children: [{
          k: "5.0★",
          v: "Google rating"
        }, {
          k: "Fresh",
          v: "Daily batter"
        }, {
          k: "Veg",
          v: "100% pure"
        }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card border border-border p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold text-primary", children: s.k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: s.v })
        ] }, s.k)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "visit", className: "py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-8 items-stretch", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl p-8 sm:p-10 text-primary-foreground relative overflow-hidden", style: {
        background: "var(--gradient-saffron)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold uppercase tracking-widest opacity-90", children: "Visit us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-3xl sm:text-4xl font-display font-semibold", children: "Come hungry. Leave happy." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-8 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-5 w-5 mt-0.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: "Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "opacity-95 text-sm leading-relaxed", children: "Zeal College Chowk, Narhe Rd, Mokarwadi, Narhe, Pune, Maharashtra 411041" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5 mt-0.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: "Hours" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "opacity-95 text-sm", children: "Open daily · Closes 9:00 PM" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-5 w-5 mt-0.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: "Phone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "opacity-95 text-sm", children: "Coming soon" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://www.google.com/maps/search/?api=1&query=Shree+Venkateshwara+Idli+Gruh+Narhe+Pune", target: "_blank", rel: "noreferrer", className: "mt-8 inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-[var(--shadow-soft)] hover:scale-[1.02] transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4" }),
          " Get Directions"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-3xl overflow-hidden border border-border min-h-[360px] bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Shree Venkateshwara Idli Gruh location map", src: "https://www.google.com/maps?q=Zeal+College+Chowk,+Narhe+Rd,+Mokarwadi,+Narhe,+Pune,+Maharashtra+411041&output=embed", className: "w-full h-full min-h-[360px]", loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-border py-10 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoAsset.url, alt: "Logo", className: "h-9 w-9 rounded-full object-contain bg-white ring-1 ring-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: "Shree Venkateshwara Idli Gruh" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: "Narhe, Pune · South Indian Breakfast" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Shree Venkateshwara Idli Gruh. Made with love."
      ] })
    ] }) })
  ] });
}
export {
  Index as component
};
