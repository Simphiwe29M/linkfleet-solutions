import { createFileRoute } from "@tanstack/react-router";
import {
  Truck,
  Tractor,
  HardHat,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Eye,
  Lightbulb,
  Briefcase,
  Handshake,
  Heart,
  ArrowRight,
} from "lucide-react";


import heroFleet from "@/assets/hero-fleet.jpg";
import serviceTransport from "@/assets/service-transport.jpg";
import serviceAgri from "@/assets/service-agri.jpg";
import serviceConstruction from "@/assets/service-construction.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LinkFleet Solutions | We Link the Fleet You Need" },
      {
        name: "description",
        content:
          "Logistics mediation across South Africa — trucking, tractors and construction machinery sourced from vetted providers, fast.",
      },
      { property: "og:title", content: "LinkFleet Solutions — We Link the Fleet You Need" },
      {
        property: "og:description",
        content:
          "We connect farms, mines, contractors and manufacturers with reliable fleet and machinery providers.",
      },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Who We Serve", href: "#market" },
  { label: "Why Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

const VALUES = [
  { icon: ShieldCheck, title: "Reliability", copy: "Vetted providers, every job." },
  { icon: Eye, title: "Transparency", copy: "Clear pricing and timelines." },
  { icon: Lightbulb, title: "Innovation", copy: "Smarter fleet matching." },
  { icon: Briefcase, title: "Professionalism", copy: "Business-grade coordination." },
  { icon: Handshake, title: "Partnerships", copy: "Long-term provider network." },
  { icon: Heart, title: "Customer-Centred", copy: "Your operation comes first." },
];

const SERVICES = [
  {
    icon: Truck,
    title: "Transport & Logistics",
    image: serviceTransport,
    alt: "Long-haul truck on the highway at dusk",
    items: [
      "Local and long-distance trucking",
      "Tautliners, flatbeds & refrigerated trucks",
      "Tippers and bulk haulage",
      "Business-to-business freight sourcing",
    ],
  },
  {
    icon: Tractor,
    title: "Agricultural Equipment",
    image: serviceAgri,
    alt: "Tractor working a wheat field at sunrise",
    items: ["Tractors of all classes", "Farm implements", "Harvesting machinery", "Seasonal project support"],
  },
  {
    icon: HardHat,
    title: "Construction Machinery",
    image: serviceConstruction,
    alt: "Excavator and TLB working on a construction site",
    items: ["TLBs and excavators", "Rollers and graders", "Water trucks", "Tipper trucks"],
  },
];

const MARKETS = [
  "Farmers & agricultural organisations",
  "Construction companies",
  "Logistics & transport firms",
  "Mining companies",
  "Contractors",
  "Manufacturing industries",
  "SMEs needing once-off or project transport",
];

const WHY = [
  "Fast fleet sourcing",
  "Access to a wide range of machinery",
  "No need to search for providers yourself",
  "Vetted and reliable partners",
  "Professional communication & coordination",
  "Cost-effective, efficient solutions",
];

const GROWTH = [
  {
    year: "Year 1",
    title: "Foundation",
    points: [
      "Direct sourcing via WhatsApp and calls",
      "Build the fleet owner and machinery database",
      "Establish brand presence on social media",
    ],
  },
  {
    year: "Year 2",
    title: "Systems & Scale",
    points: [
      "Online platform for booking requests",
      "Partnerships expanded across provinces",
      "Subscription packages for providers",
    ],
  },
  {
    year: "Year 3",
    title: "National Expansion",
    points: [
      "Automated matching system",
      "National network of verified partners",
      "Strategic corporate supply agreements",
    ],
  },
];

const WHATSAPP =
  "https://wa.me/27796787942?text=" +
  encodeURIComponent("Hi LinkFleet Solutions, I'd like to request a fleet.");

// Opens WhatsApp in a real top-level tab. Inside embedded previews a plain
// target="_blank" can stay in the frame, which WhatsApp refuses to render.
function openWhatsApp(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const opened = window.open(WHATSAPP, "_blank", "noopener,noreferrer");
  if (!opened) {
    (window.top ?? window).location.href = WHATSAPP;
  }
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img src="/favicon.png" alt="LinkFleet Solutions" className="h-10 w-auto" />
            <span className="sr-only">LinkFleet Solutions</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Request a Fleet
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <img
            src={heroFleet}
            alt="Fleet of tipper trucks and machinery lined up at golden hour"
            width={1920}
            height={1080}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,oklch(0.18_0.05_264/0.94)_0%,oklch(0.18_0.05_264/0.75)_55%,oklch(0.18_0.05_264/0.35)_100%)]" />
          <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-5 py-28 md:py-40">
            <span className="mb-6 w-fit border-l-4 border-accent pl-3 text-xs font-bold uppercase tracking-[0.35em] text-accent">
              Logistics Mediation · South Africa
            </span>
            <h1 className="max-w-4xl text-5xl leading-[0.92] text-primary-foreground sm:text-7xl md:text-8xl">
              We Link The <span className="text-gradient-brand">Fleet</span> You Need
            </h1>
            <p className="mt-7 max-w-xl text-lg text-primary-foreground/75">
              Trucking, tractors and construction machinery sourced from vetted providers — so you
              can move loads, break ground and harvest on time.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={WHATSAPP}
                onClick={openWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-4 text-sm font-bold uppercase tracking-widest text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-sm border border-primary-foreground/30 px-7 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Our Fleet Categories <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="hazard-rule h-2 w-full" />
        </section>

        {/* Stats strip */}
        <section className="surface-steel">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 md:grid-cols-4">
            {[
              ["5+", "Industries served"],
              ["3", "Fleet categories"],
              ["10–20%", "Commission per job"],
              ["24/7", "Sourcing requests"],
            ].map(([big, small]) => (
              <div key={small} className="py-9 text-center">
                <div className="font-display text-4xl text-accent md:text-5xl">{big}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-widest opacity-70">
                  {small}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-24">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionLabel>About Us</SectionLabel>
              <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
                The bridge between fleet owners and the businesses that need them
              </h2>
            </div>
            <div className="space-y-5 text-lg text-muted-foreground">
              <p>
                LinkFleet Solutions is a logistics mediation company that connects clients with
                reliable trucking, tractor and construction machinery service providers. We bridge
                the gap between fleet owners and businesses in need of transportation or heavy
                equipment.
              </p>
              <p>
                Our job is to simplify operations by finding the right fleet quickly and
                efficiently — saving you time, effort and unnecessary costs. We operate across
                agriculture, construction, logistics, mining and manufacturing.
              </p>
              <div className="grid gap-6 pt-4 sm:grid-cols-2">
                <div className="border-l-2 border-accent pl-5">
                  <h3 className="text-2xl">Mission</h3>
                  <p className="mt-2 text-base">
                    To simplify access to logistics and machinery services by linking clients with
                    reputable providers quickly, professionally and transparently.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-5">
                  <h3 className="text-2xl">Vision</h3>
                  <p className="mt-2 text-base">
                    To become South Africa's leading logistics mediation hub — recognised for
                    reliability, speed and innovative fleet-sourcing solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-card p-7">
                <v.icon className="h-6 w-6 text-accent" />
                <h3 className="mt-4 text-xl">{v.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="surface-steel py-24">
          <div className="mx-auto max-w-7xl px-5">
            <SectionLabel>Our Core Services</SectionLabel>
            <h2 className="mt-4 max-w-2xl text-4xl leading-tight md:text-5xl">
              Professional sourcing and coordination
            </h2>
            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <article
                  key={s.title}
                  className="group overflow-hidden rounded-sm bg-card text-card-foreground"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.alt}
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 left-0 flex items-center gap-2 bg-accent px-4 py-2 text-accent-foreground">
                      <s.icon className="h-5 w-5" />
                      <span className="font-display text-xl tracking-wide">{s.title}</span>
                    </div>
                  </div>
                  <ul className="space-y-3 p-7">
                    {s.items.map((i) => (
                      <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-14 grid gap-8 rounded-sm border border-primary-foreground/15 p-8 md:grid-cols-3">
              <div>
                <h3 className="text-2xl">Coordination & Support</h3>
                <p className="mt-2 text-sm opacity-70">
                  We stay in the middle of every job until it lands.
                </p>
              </div>
              {[
                "Communicating between clients and verified service providers",
                "Confirming availability, pricing and timelines",
                "Maintaining a trusted provider database",
              ].map((c, idx) => (
                <div key={c} className="flex gap-4">
                  <span className="font-display text-3xl text-accent">0{idx + 1}</span>
                  <p className="text-sm opacity-85">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Market + Why */}
        <section id="market" className="mx-auto max-w-7xl px-5 py-24">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <SectionLabel>Target Market</SectionLabel>
              <h2 className="mt-4 text-4xl leading-tight">Who we serve</h2>
              <ul className="mt-8 space-y-3">
                {MARKETS.map((m) => (
                  <li
                    key={m}
                    className="flex items-center gap-4 border-b border-border pb-3 text-lg"
                  >
                    <span className="h-2 w-2 shrink-0 rotate-45 bg-accent" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div id="why">
              <SectionLabel>Why LinkFleet</SectionLabel>
              <h2 className="mt-4 text-4xl leading-tight">Why clients choose us</h2>
              <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
                {WHY.map((w) => (
                  <div key={w} className="bg-card p-6 text-base font-medium">
                    {w}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Growth */}
        <section className="border-y border-border bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-5">
            <SectionLabel>Growth Strategy</SectionLabel>
            <h2 className="mt-4 text-4xl leading-tight">The road ahead</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {GROWTH.map((g) => (
                <div key={g.year} className="border-t-4 border-accent bg-card p-7">
                  <div className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
                    {g.year}
                  </div>
                  <h3 className="mt-2 text-2xl">{g.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {g.points.map((p) => (
                      <li key={p}>— {p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="surface-steel py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <SectionLabel>Contact</SectionLabel>
              <h2 className="mt-4 text-4xl leading-tight md:text-6xl">
                Tell us what you need moved, dug or harvested.
              </h2>
              <p className="mt-5 max-w-lg opacity-75">
                Send us the job — load type, location, dates — and we'll come back with a matched,
                vetted provider and a price.
              </p>
              <a
                href={WHATSAPP}
                onClick={openWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-4 text-sm font-bold uppercase tracking-widest text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Business
              </a>
            </div>
            <div className="space-y-px bg-primary-foreground/15">
              <ContactRow icon={Phone} label="Phone">
                <a href="tel:+27796787942" className="hover:text-accent">
                  079 678 7942
                </a>
                <span className="opacity-40"> / </span>
                <a href="tel:+27718241131" className="hover:text-accent">
                  071 824 1131
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                <a href="mailto:linkfleetsolutions@gmail.com" className="break-all hover:text-accent">
                  linkfleetsolutions@gmail.com
                </a>
              </ContactRow>
              <ContactRow icon={MessageCircle} label="WhatsApp Business">
                <a href={WHATSAPP} onClick={openWhatsApp} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  079 678 7942
                </a>
              </ContactRow>
              <ContactRow icon={MapPin} label="Location">
                Serving clients across South Africa
              </ContactRow>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-steel text-primary-foreground">
        <div className="hazard-rule h-1.5 w-full" />
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
          <img src="/logo.png" alt="LinkFleet Solutions" className="h-10 w-auto" />
          <p className="text-xs uppercase tracking-[0.25em] opacity-60">
            © {new Date().getFullYear()} LinkFleet Solutions · Your trusted partner in equipment
            sourcing
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="border-l-4 border-accent pl-3 text-xs font-bold uppercase tracking-[0.35em] text-accent">
      {children}
    </span>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="surface-steel flex items-start gap-4 p-6">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" />
      <div>
        <div className="text-xs font-bold uppercase tracking-widest opacity-60">{label}</div>
        <div className="mt-1 text-lg">{children}</div>
      </div>
    </div>
  );
}
