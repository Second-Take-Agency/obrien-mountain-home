import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import CTASection from '@/components/CTASection';
import ContactForm from '@/components/ContactForm';
import { Button } from '@/components/ui/button';
import GoogleReviews from '@/components/GoogleReviews';
import { locations } from '@/data/locations';
import { services } from '@/data/services';
import { blogIndex as blogs } from '@/data/blogIndex';
import { postCoversCity } from '@/data/postCities';
import ServiceCard from '@/components/ServiceCard';
import PromotionsSection from '@/components/PromotionsSection';
import FAQ from '@/components/FAQ';
import { faqs } from '@/data/faqs';
import { locationDecks } from '@/data/locationDecks';
import { portfolioProjects } from '@/data/portfolio';
import { BUSINESS, BUSINESS_ID, POSTAL_ADDRESS, GBP_URL, SAME_AS } from '@/data/business';
import { MapPin, ShieldCheck, Hammer, Home, CheckCircle2, ClipboardCheck } from 'lucide-react';
import NotFound from '@/pages/NotFound';
import { AnimatedSection, StaggeredGrid } from '@/components/AnimatedSection';
import ParallaxHero from '@/components/ParallaxHero';

const LocationPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = locations.find(l => l.slug === slug);

  if (!location) {
    return <NotFound />;
  }

  /* Related posts, in order of how related they actually are: posts written about
     this city first, then region-wide posts. Previously only Paradise and Magalia
     got anything targeted and the other six pages fell through to blogs.slice(0, 2),
     which put the same two newest posts on every location page under a heading that
     claimed they were relevant to that town. The `cities` tags in blogs.ts drive
     this now, and every location has at least one genuinely local post. */
  const relatedBlogPosts = [
    ...blogs.filter(b => postCoversCity(b, location.slug)),
    ...blogs.filter(
      b => postCoversCity(b, "northern-california") && !postCoversCity(b, location.slug)
    ),
  ].slice(0, 3);

  /* Search titles: SEO appends " | O'Brien Mountain Home" (24 chars), so the page part
     stays at 41 or less to keep the whole title under ~65 and uncut in Google. The two
     longest place names drop "Decks" from the title only; the H1 still says it. */
  const city = location.name.replace(/, CA$/, '').replace('Northern California', 'Northern CA');
  const fullSeoTitle = `${city} Siding, Decks & Fire Hardening`;
  const seoTitle = fullSeoTitle.length <= 41 ? fullSeoTitle : `${city} Siding & Fire Hardening`;

  const deck = locationDecks[location.slug];
  const cityShort = location.name.split(',')[0];
  // Deck projects from this town, then other deck projects as nearby examples.
  const deckProjects = [
    ...portfolioProjects.filter(p => p.slug && p.location === location.name && (p.category === 'decking' || /deck/i.test(p.title))),
    ...portfolioProjects.filter(p => p.slug && p.category === 'decking' && p.location !== location.name),
  ].slice(0, 3);

  // Location-specific FAQs first (including the town's deck question), then general ones.
  const ownFaqs = [...(location.faqs ?? []), ...(deck ? [deck.faq] : [])];
  const locationFaqItems = ownFaqs.length
    ? [...ownFaqs.map(f => ({ question: f.q, answer: f.a })), ...faqs.slice(0, 3)]
    : faqs;

  // FAQPage schema using location-specific FAQs when available
  const locationFaqSchema = ownFaqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": ownFaqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      }
    : null;

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={seoTitle}
        /* Each location has hand-written, differentiated copy — use it instead of a
           templated sentence, so the 8 location pages stop sharing one description. */
        description={location.description}
        canonical={`/locations/${location.slug}`}
        schema={[
          {
            "@context": "https://schema.org",
            // Same business entity as every other page (src/data/business.ts),
            // with this town as the area served.
            "@type": "GeneralContractor",
            "@id": BUSINESS_ID,
            "name": BUSINESS.name,
            "telephone": BUSINESS.telephone,
            "url": BUSINESS.url,
            "hasMap": GBP_URL,
            "sameAs": SAME_AS,
            "address": POSTAL_ADDRESS,
            "geo": { "@type": "GeoCoordinates", ...BUSINESS.geo },
            // The Northern California page covers a region, not a city, so it is
            // typed as an AdministrativeArea. The city pages keep City + the
            // county as containedInPlace.
            "areaServed": location.slug === "northern-california"
              ? {
                  "@type": "AdministrativeArea",
                  "name": "Northern California"
                }
              : {
                  "@type": "City",
                  "name": location.name,
                  "containedInPlace": {
                    "@type": "AdministrativeArea",
                    "name": location.county
                  }
                }
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://obrienmountainhome.com" },
              { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": "https://obrienmountainhome.com/locations" },
              { "@type": "ListItem", "position": 3, "name": location.name, "item": `https://obrienmountainhome.com/locations/${location.slug}` }
            ]
          },
          ...(locationFaqSchema ? [locationFaqSchema] : [])
        ]}
      />
      
      <Header />

      <main>
        {/* Hero Section */}
        <ParallaxHero
          src="/images/site/c1315190.webp"
          alt={`${location.name} Northern California home exterior`}
          overlayClass="bg-slate-900/75"
        >
          <div className="container mx-auto px-4 text-center py-32 relative z-10">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-bold text-sm mb-6">
                <MapPin className="w-4 h-4" />
                {location.county}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Siding, Decking &amp; Fire Hardening in {location.name}</h1>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
                {location.description}
              </p>

              {/* Every city carries an accurate, distinct localFocus array in
                  locations.ts, and until now nothing rendered it. These are the
                  few genuinely local terms on an otherwise templated page. */}
              {location.localFocus?.length > 0 && (
                <ul className="flex flex-wrap justify-center gap-2 mb-10 max-w-3xl mx-auto">
                  {location.localFocus.map((focus) => (
                    <li
                      key={focus}
                      className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-slate-200 text-sm font-medium"
                    >
                      {focus}
                    </li>
                  ))}
                </ul>
              )}

              <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg font-bold bg-primary text-slate-900 hover:bg-primary/90">
                <Link to="/contact">Request an Estimate</Link>
              </Button>
            </AnimatedSection>
          </div>
        </ParallaxHero>

        {/* Services Hub */}
        <section className="py-24 bg-slate-50 border-b border-slate-100">
          <div className="container mx-auto px-4">
            <AnimatedSection className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services in {location.name}</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Comprehensive exterior solutions designed for the unique challenges of Northern California living.
              </p>
            </AnimatedSection>
            <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" staggerMs={110}>
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </StaggeredGrid>
          </div>
        </section>

        {/* Deck building in this town: town-specific copy from locationDecks.ts */}
        {deck && (
          <section className="py-24 bg-white border-b border-slate-100">
            <div className="container mx-auto px-4 max-w-5xl">
              <AnimatedSection>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {location.slug === 'northern-california' ? 'Deck Builder for Northern California' : `Deck Builder in ${location.name}`}
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">{deck.intro}</p>
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                  <ul className="space-y-3">
                    {deck.points.map(point => (
                      <li key={point} className="flex items-start gap-3 text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
                    <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <ClipboardCheck className="w-5 h-5 text-primary" />
                      Deck permits in {cityShort}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{deck.permits} We pull the permit and schedule the inspections for you.</p>
                  </div>
                </div>
                {deckProjects.length > 0 && (
                  <>
                    <h3 className="text-xl font-bold mb-4">Recent deck projects</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                      {deckProjects.map(p => (
                        <Link key={p.id} to={`/portfolio/${p.slug}`} className="group block rounded-2xl overflow-hidden border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all">
                          <img src={p.image} alt={p.title} className="w-full h-40 object-cover" loading="lazy" />
                          <div className="p-4">
                            <div className="font-semibold text-slate-900 group-hover:text-primary leading-snug">{p.title}</div>
                            <div className="text-xs text-slate-500 mt-1">{p.location}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
                <Button asChild size="lg" className="rounded-full px-8 font-bold">
                  <Link to="/services/decking">See our deck building services</Link>
                </Button>
              </AnimatedSection>
            </div>
          </section>
        )}

        <PromotionsSection />

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-12 text-center">Why Homeowners in {location.name.split(',')[0]} Need Durable, Fire-Aware Exterior Upgrades</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-10 h-10 text-primary mb-6" />
                  <h3 className="font-bold mb-4">Wildfire Resilience</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    With increasing fire risks in {location.county}, ember-resistant vents and fire-hardened exteriors are no longer optional—they are essential protection.
                  </p>
                </div>
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
                  <Hammer className="w-10 h-10 text-primary mb-6" />
                  <h3 className="font-bold mb-4">Climate Durability</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    From the intense North State sun to seasonal rains, our material choices are selected to withstand local weather conditions year-round.
                  </p>
                </div>
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
                  <Home className="w-10 h-10 text-primary mb-6" />
                  <h3 className="font-bold mb-4">Property Value</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Modern siding and custom decks not only protect your home but significantly increase its curb appeal and market value in the {location.name} area.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Area List */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold mb-2">Our Northern California Service Areas</h2>
              <p className="text-slate-400 text-sm">We provide expert decking, siding, and fire hardening across the North State.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {locations.map((loc) => (
                <Link 
                  key={loc.id} 
                  to={`/locations/${loc.slug}`}
                  className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition-colors"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <GoogleReviews />

        {/* ─── Related Articles ─── */}
        {relatedBlogPosts.length > 0 && (
          <section className="py-16 bg-slate-50 border-t border-slate-100">
            <div className="container mx-auto px-4">
              <AnimatedSection className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">Related Articles</h2>
                <p className="text-slate-500 text-sm">Resources for {location.name.split(',')[0]} homeowners</p>
              </AnimatedSection>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {relatedBlogPosts.map(post => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-primary/30 hover:shadow-md transition-all"
                  >
                    <img src={post.image} alt={post.title} className="w-full h-40 object-cover" loading="lazy" />
                    <div className="p-5">
                      <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors mb-2 leading-snug">{post.title}</h3>
                      <p className="text-sm text-slate-500 line-clamp-2">{post.excerpt}</p>
                      <span className="inline-block mt-3 text-xs font-semibold text-primary">Read Article →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quote form, same as the service pages. Location pages had no form, so
            visitors had to click through to /contact to ask for an estimate. */}
        <section id="estimate" className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/site/477298a7.webp"
              alt={`Finished deck on a ${location.name} area home`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-slate-950/85" />
          </div>
          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Request Your Free Estimate in {location.name.split(',')[0]}
              </h2>
              <p className="text-slate-300 text-lg">Tell us about your project and we'll help you figure out the best next step.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <ContactForm defaultLocation={location.slug === "northern-california" ? "" : location.name} />
            </div>
          </div>
        </section>

        <FAQ items={locationFaqItems} title={`Local FAQ for ${location.name.split(',')[0]}`} />

        <CTASection 
          title={`Ready to Protect or Upgrade Your ${location.name.split(',')[0]} Home?`}
          description="Tell us what you are working on, and we will help you figure out the best next step."
        />
      </main>

      <Footer />
    </div>
  );
};

export default LocationPage;
