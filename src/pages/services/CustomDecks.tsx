import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import CTASection from '@/components/CTASection';
import { Button } from '@/components/ui/button';
import GoogleReviews from '@/components/GoogleReviews';
import { Hammer, Sun, Shield, Layers, AlertTriangle, Wind, Flame, ClipboardCheck, CheckCircle2, MapPin, BookOpen } from 'lucide-react';
import FAQ from '@/components/FAQ';
import { serviceFaqs } from '@/data/faqs';
import PortfolioGallery from '@/components/PortfolioGallery';
import PromotionsSection from '@/components/PromotionsSection';
import PartnersSection from '@/components/PartnersSection';
import ContactForm from '@/components/ContactForm';
import { AnimatedSection, StaggeredGrid } from '@/components/AnimatedSection';
import ParallaxHero from '@/components/ParallaxHero';
import { locations } from '@/data/locations';
import { BUSINESS_REF } from '@/data/business';
import LazySection from '@/components/LazySection';

// Lazy: keeps the 233 KB blog data chunk out of this page's critical bundle.
const RelatedPosts = React.lazy(() => import('@/components/RelatedPosts'));

const deckServiceAreaLocations = locations.filter(l => l.slug !== 'northern-california');

// What moves the price of a deck. No dollar figures on purpose: every quote is
// itemised after a site visit, and published numbers go stale fast.
const deckCostFactors = [
  { title: "Size and shape", text: "Square footage is the biggest driver. Multi-level decks, curves, and built-in benches or planters add framing and labor." },
  { title: "Height off the ground", text: "A ground-level deck costs far less than a second-story deck. Taller decks need bigger posts, deeper footings, bracing, and longer stairs." },
  { title: "Framing: wood or steel", text: "Pressure-treated wood framing costs less up front. Fortress steel framing costs more but will not rot, warp, or feed a fire." },
  { title: "Decking boards", text: "Pressure-treated wood is the lowest cost. Composite (Trex, TimberTech) sits in the middle. Premium PVC costs the most and needs the least care." },
  { title: "Railings and stairs", text: "Wood railings cost the least. Aluminum, cable, and glass railings cost more but last longer and keep the view open." },
  { title: "Permits and fire-zone rules", text: "Most attached or raised decks need a permit. Homes in a fire hazard zone also need decking that meets California's wildfire building code." },
  { title: "Removing the old deck", text: "Tear-out and haul-away of an old deck, plus any rot found in the house's ledger board, is part of the price on a replacement." },
  { title: "Site and access", text: "Steep lots, rocky soil, and tight side yards take more time to dig footings and move materials in." },
];

const deckMaterials = [
  { name: "Pressure-treated wood", upkeep: "Seal or stain every 1–3 years", fire: "Burns; usually not approved for decking in fire zones", bestFor: "Tight budgets, ground-level decks" },
  { name: "Composite (Trex, TimberTech)", upkeep: "Wash once or twice a year", fire: "Many lines are approved for California fire zones", bestFor: "Most Redding homes: low upkeep at a mid-range price" },
  { name: "PVC decking", upkeep: "Wash once or twice a year", fire: "Several lines carry Class B or better flame-spread ratings", bestFor: "Hot, sunny decks and the longest life" },
  { name: "Fortress steel framing", upkeep: "None", fire: "Does not burn", bestFor: "Elevated decks, hillside lots, and wildfire areas" },
];

const deckProcess = [
  { step: "Free on-site estimate", text: "We visit, measure, check the soil, slope and any existing deck, and talk through how you want to use the space." },
  { step: "Design and materials", text: "You get an itemised quote with material options side by side, so you can see what each choice costs." },
  { step: "Permits", text: "We pull the building permit and make sure the design meets California code and any fire-zone rules for your address." },
  { step: "Build", text: "Footings, framing, boards, railings and stairs. Most decks take one to three weeks once work starts." },
  { step: "Final walkthrough", text: "We walk the finished deck with you, pass the final inspection, and leave the site clean." },
];

// Deck guides already on the blog, linked from here so the page and the posts
// support each other.
const deckGuides = [
  { slug: "/redding-deck-permit-guide", title: "Redding deck permit guide" },
  { slug: "redding-ca-composite-deck-costs-2026-pricing-guide", title: "Redding composite deck costs: 2026 pricing guide" },
  { slug: "redding-ca-deck-repair-replacement-costs", title: "Deck repair or replacement? Costs and choices" },
  { slug: "best-decking-materials-for-redding-heat", title: "Best decking materials for Redding heat" },
  { slug: "magalia-ca-decking-composite-vs-wood-longevity-total-cost", title: "Composite vs. wood: which lasts longer?" },
  { slug: "mount-shasta-fire-resistant-decking-wui-compliance", title: "Fire-resistant decking and WUI rules" },
  { slug: "oroville-ca-deck-wildfire-protection-under-elevated-deck", title: "Protecting the area under an elevated deck" },
  { slug: "shasta-lake-deck-permit-shasta-county", title: "Deck permits in Shasta County" },
  { slug: "redding-ca-deck-snow-load-capacity-winter-safety", title: "Deck snow load and winter safety" },
];

const deckFeatures = [
  {
    icon: Hammer,
    title: "New Deck Construction",
    badge: "Most Popular",
    badgeColor: "bg-blue-100 text-blue-700",
    description: "Full custom deck builds from framing to finish. We design around your lot, view, and lifestyle.",
    detail: "We handle structural review, framing, decking material, railings, and stairs — all in one project."
  },
  {
    icon: Layers,
    title: "Deck Resurfacing",
    badge: "High Value",
    badgeColor: "bg-green-100 text-green-700",
    description: "Replace only the deck boards while keeping existing framing — a cost-effective upgrade for decks in good structural shape.",
    detail: "Upgrade to composite or PVC boards for a low-maintenance surface that handles NorCal sun and heat better than wood."
  },
  {
    icon: AlertTriangle,
    title: "Deck Repair",
    badge: "Safety First",
    badgeColor: "bg-orange-100 text-orange-700",
    description: "Loose boards, failing railings, rot, and structural soft spots — we diagnose and repair what's wrong before it becomes dangerous.",
    detail: "We assess the full deck, not just the visible damage, and give you an honest picture of what needs attention."
  },
  {
    icon: Shield,
    title: "Fire-Aware Deck Materials",
    badge: "NorCal Smart",
    badgeColor: "bg-red-100 text-red-700",
    description: "Composite and PVC decking options that reduce the fire load on and under your deck — important in wildfire-prone areas.",
    detail: "Combined with ember-blocking skirting and proper underfloor clearance, the right deck material is part of a smarter exterior."
  },
  {
    icon: Wind,
    title: "Railing & Stair Details",
    badge: "Code Compliant",
    badgeColor: "bg-purple-100 text-purple-700",
    description: "Safe, code-compliant railing and stair installation to match your deck design and meet California building standards.",
    detail: "We handle permits and ensure railing heights, baluster spacing, and stair rise/run meet local code requirements."
  },
  {
    icon: Sun,
    title: "NorCal Climate Design",
    badge: "Built Local",
    badgeColor: "bg-yellow-100 text-yellow-700",
    description: "Decks built for the North State — designed to handle UV, summer heat, seasonal rain, and the temperature swings Redding sees every year.",
    detail: "Material and finish choices that hold up in our climate without requiring constant sealing, staining, or replacement."
  },
];

const deckingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Deck Builder",
  "name": "Deck Builder and Decking Contractor in Redding, CA",
  "description": "Beautiful, durable decks built for Northern California weather, mountain views, family gatherings, and long-term outdoor living.",
  "provider": BUSINESS_REF,
  "areaServed": deckServiceAreaLocations.map(l => ({ "@type": "City", "name": l.name })),
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Decking Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "New Deck Construction" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Deck Resurfacing" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Deck Repair" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fire-Aware Deck Materials" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Railing & Stair Installation" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Composite & PVC Decking" } }
    ]
  }
};

const deckingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": serviceFaqs["decking"].map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const deckingBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://obrienmountainhome.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://obrienmountainhome.com/services" },
    { "@type": "ListItem", "position": 3, "name": "Custom Decks", "item": "https://obrienmountainhome.com/services/decking" }
  ]
};

const CustomDecks = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Deck Builder & Deck Repair in Redding, CA"
        description="Licensed deck builder in Redding, CA. Composite, PVC and steel-frame decks built for fire-zone rules. See what drives deck costs and get a free estimate."
        canonical="/services/decking"
        schema={[deckingServiceSchema, deckingFaqSchema, deckingBreadcrumbSchema]}
      />
      
      <Header />

      <main>
        {/* Hero */}
        <ParallaxHero
          src="/images/site/27902a8d.webp"
          alt="Custom deck built in Northern California"
          overlayClass="bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/50"
        >
          <div className="container mx-auto px-4 py-32">
            <AnimatedSection className="max-w-3xl text-white">
              <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 text-primary text-sm font-semibold mb-6">
                <Hammer className="w-4 h-4" />
                Custom Deck Services
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Deck Builder in Redding, CA</h1>
              <p className="text-xl md:text-2xl text-slate-200 mb-6 leading-relaxed">
                Custom decks, deck repair and resurfacing, built for Northern California heat, wildfire rules, and long-term outdoor living.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200 mb-10">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" />CA License #1135995</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" />5.0 stars on Google</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" />Fire-zone compliant materials</li>
              </ul>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg font-bold bg-primary text-slate-900 hover:bg-primary/90">
                  <Link to="/contact">Request a Deck Estimate</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg font-bold border-white/40 bg-white/10 hover:bg-white/20 text-white">
                  <Link to="/portfolio">See Our Work</Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </ParallaxHero>

        {/* Intro: who we are, for the "deck builder / decking contractor" searches */}
        <section className="py-20 bg-white border-b border-slate-100">
          <div className="container mx-auto px-4 max-w-4xl">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">A Local Decking Contractor Who Builds for the North State</h2>
              <div className="space-y-5 text-lg text-slate-600 leading-relaxed">
                <p>
                  O'Brien Mountain Home is a licensed deck builder based in Redding, CA, owned and run by Marcus Crans.
                  We design and build new decks, repair and resurface old ones, and upgrade decks with fire-resistant
                  materials for homes across Shasta, Tehama, Butte and Siskiyou counties.
                </p>
                <p>
                  Redding decks take a beating: summers over 100°F, strong UV, winter rain, and the constant risk of
                  wildfire embers. That is why we steer most homeowners toward composite or PVC boards and, on raised
                  or hillside decks, Fortress steel framing. These materials do not rot, need little upkeep, and many
                  meet California's wildfire building code.
                </p>
                <p>
                  Every project starts with a free on-site visit and an itemised quote, so you can see exactly what each
                  material and design choice costs before any work begins.
                </p>
              </div>
              <p className="mt-6 text-sm text-slate-400">
                Updated <time dateTime="2026-12-10">December 10, 2026</time>
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Service Feature Boxes */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <AnimatedSection className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Custom Deck Services</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">From new builds to repairs to fire-aware material upgrades — here is what we handle.</p>
            </AnimatedSection>
            <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto" staggerMs={100}>
              {deckFeatures.map((feature, i) => (
                <div key={i} className="group bg-white border border-slate-200 shadow-sm rounded-2xl p-8 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 cursor-default h-full flex flex-col">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${feature.badgeColor}`}>
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors duration-200">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">{feature.description}</p>
                  <div className="border-t border-slate-200 pt-4 mt-auto">
                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Detail</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{feature.detail}</p>
                  </div>
                </div>
              ))}
            </StaggeredGrid>
          </div>
        </section>

        {/* Deck cost factors */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <AnimatedSection className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Does a Deck Cost in Redding?</h2>
              <p className="text-slate-500 max-w-3xl mx-auto">
                Every deck is different, so we quote each one after seeing the site. These are the things that move the
                price up or down, so you know what to expect before we visit.
              </p>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {deckCostFactors.map((f) => (
                <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-600 mt-10">
              Want real numbers? Read our{' '}
              <Link to="/blog/redding-ca-composite-deck-costs-2026-pricing-guide" className="text-primary font-semibold hover:underline">
                Redding composite deck cost guide
              </Link>{' '}
              or{' '}
              <Link to="/contact" className="text-primary font-semibold hover:underline">request a free itemised estimate</Link>.
            </p>
          </div>
        </section>

        {/* Materials comparison */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <AnimatedSection className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Deck Materials Compared</h2>
              <p className="text-slate-500 max-w-3xl mx-auto">
                We install Trex, TimberTech, PVC decking and Fortress steel framing. Here is how they compare in Redding's climate.
              </p>
            </AnimatedSection>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">Material</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Upkeep</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Fire performance</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  {deckMaterials.map((m, i) => (
                    <tr key={m.name} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                      <th scope="row" className="px-5 py-4 font-bold text-slate-900">{m.name}</th>
                      <td className="px-5 py-4 text-slate-600">{m.upkeep}</td>
                      <td className="px-5 py-4 text-slate-600">{m.fire}</td>
                      <td className="px-5 py-4 text-slate-600">{m.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Fire-zone / WUI decks */}
        <section className="py-24 bg-slate-950 text-white">
          <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-[auto,1fr] gap-10 items-start">
            <div className="w-16 h-16 rounded-2xl bg-red-500/15 flex items-center justify-center">
              <Flame className="w-8 h-8 text-red-400" />
            </div>
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Fire-Safe Decks for Wildfire Zones (WUI)</h2>
              <div className="space-y-5 text-slate-300 leading-relaxed">
                <p>
                  Much of Redding, Shasta Lake, Paradise, Magalia and the foothills sits in a Fire Hazard Severity Zone,
                  also called the wildland-urban interface (WUI). New and replacement decks in these areas fall under
                  California's wildfire building code (Chapter 7A), which limits which decking boards can be used.
                </p>
                <p>
                  A deck is often where a house catches fire: embers land on the boards or collect underneath. We build
                  decks that lower that risk:
                </p>
                <ul className="space-y-3">
                  {[
                    "Decking boards that meet California's fire-zone requirements",
                    "Fortress steel framing that will not burn",
                    "Ember-resistant skirting or a clear, non-combustible area under the deck",
                    "Metal flashing where the deck meets the house",
                    "Gaps and clearances that keep leaves and debris from building up",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  Fire-safe decks pair well with our{' '}
                  <Link to="/services/fire-hardening" className="text-primary font-semibold hover:underline">home fire hardening services</Link>.
                  Not sure if your address is in a fire zone? We check it during the estimate.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <AnimatedSection className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How Our Deck Building Process Works</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">From the first visit to the final inspection, here is what to expect.</p>
            </AnimatedSection>
            <ol className="space-y-6">
              {deckProcess.map((p, i) => (
                <li key={p.step} className="flex gap-5 items-start bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <span className="w-10 h-10 shrink-0 rounded-full bg-primary text-slate-900 font-bold flex items-center justify-center">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                      {i === 2 && <ClipboardCheck className="w-4 h-4 text-primary" />}
                      {p.step}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PromotionsSection />
        <PortfolioGallery limit={3} initialCategory="Decking" />
        <PartnersSection />
        <GoogleReviews />

        <FAQ items={serviceFaqs["decking"]} title="Decking FAQ" className="bg-slate-50" />

        {/* CTA Form with background image */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/site/477298a7.webp"
              alt="Beautiful outdoor deck on a Northern California home"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-slate-950/85" />
          </div>
          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Request Your Deck Estimate</h2>
              <p className="text-slate-300 text-lg">Tell us about your project and we'll help you figure out the best next step.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* ─── Service Areas ─── */}
        <section className="py-16 bg-slate-50 border-t border-slate-100">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 flex items-center justify-center gap-2">
              <MapPin className="w-6 h-6 text-primary" />
              Deck Builder Serving Redding and Northern California
            </h2>
            <p className="text-slate-600 mb-8">
              Based in Redding, we build and repair decks in Shasta Lake, Anderson, Red Bluff,
              Chico, Oroville, Paradise, Magalia, Mount Shasta and the towns in between.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {deckServiceAreaLocations.map(loc => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary transition-colors"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Deck guides (static links, crawlable without the lazy blog chunk) ─── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              Redding Deck Guides
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deckGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    to={g.slug.startsWith('/') ? g.slug : `/blog/${g.slug}`}
                    className="block h-full rounded-xl border border-slate-200 px-5 py-4 font-medium text-slate-800 hover:border-primary hover:text-primary transition-colors"
                  >
                    {g.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── From Our Blog ─── */}
        <LazySection minHeight="380px">
          <React.Suspense fallback={null}>
            <RelatedPosts category="Decking" />
          </React.Suspense>
        </LazySection>

        <CTASection
          title="Ready to Build Your Dream Deck?"
          description="Get an honest estimate for your custom decking project today."
        />
      </main>

      <Footer />
    </div>
  );
};

export default CustomDecks;
