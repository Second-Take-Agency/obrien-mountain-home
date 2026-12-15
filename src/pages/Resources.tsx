import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Flame, Hammer, Home, Link2, Copy, Check, Download, ClipboardCheck } from 'lucide-react';
import SEO from '@/components/SEO';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import { BUSINESS, ADDRESS_ONE_LINE, BUSINESS_ID } from '@/data/business';

// A linkable hub: homeowner guides grouped by topic, plus a "link to us" kit so
// suppliers, partners, the chamber and directories can link with the right
// name, address and description. Hand-picked slugs keep the 500 KB blog data
// chunk off this page.

type Guide = { slug: string; title: string };
/** Blog slugs link to /blog/<slug>; a value starting with "/" is a standalone page. */
const guideHref = (slug: string) => (slug.startsWith('/') ? slug : `/blog/${slug}`);

const sections: { id: string; title: string; icon: React.ElementType; intro: string; guides: Guide[] }[] = [
  {
    id: "decks",
    title: "Deck guides",
    icon: Hammer,
    intro: "Costs, materials, permits and upkeep for decks in Redding and the North State.",
    guides: [
      { slug: "/redding-deck-permit-guide", title: "Redding deck permit guide: when you need one" },
      { slug: "redding-ca-composite-deck-costs-2026-pricing-guide", title: "Redding composite deck costs: 2026 pricing guide" },
      { slug: "redding-ca-deck-repair-replacement-costs", title: "Deck repair or replacement? Costs and choices" },
      { slug: "best-decking-materials-for-redding-heat", title: "Best decking materials for Redding heat" },
      { slug: "magalia-ca-decking-composite-vs-wood-longevity-total-cost", title: "Composite vs. wood decking: longevity and total cost" },
      { slug: "shasta-lake-deck-permit-shasta-county", title: "Deck permits in Shasta County" },
      { slug: "mount-shasta-fire-resistant-decking-wui-compliance", title: "Fire-resistant decking and WUI compliance" },
      { slug: "oroville-ca-deck-wildfire-protection-under-elevated-deck", title: "Wildfire protection under an elevated deck" },
      { slug: "redding-ca-deck-snow-load-capacity-winter-safety", title: "Deck snow load and winter safety" },
    ],
  },
  {
    id: "fire",
    title: "Wildfire and home hardening guides",
    icon: Flame,
    intro: "Zone 0 rules, ember-resistant vents, insurance and defensible space in Northern California.",
    guides: [
      { slug: "why-fire-hardening-is-not-optional-norcal", title: "Why fire hardening is not optional in NorCal" },
      { slug: "redding-zone-0-defensible-space-compliance-deadlines", title: "Redding Zone 0 defensible space deadlines" },
      { slug: "paradise-ca-zone-0-defensible-space-fire-hardening-rules", title: "Paradise Zone 0 and fire hardening rules" },
      { slug: "magalia-ember-resistant-vents-cost-wildfire-safety", title: "Ember-resistant vents: cost and safety" },
      { slug: "redding-ca-fair-plan-wildfire-hardening-discounts", title: "FAIR Plan wildfire hardening discounts" },
      { slug: "magalia-ca-home-hardening-documentation-insurance-renewal", title: "Documenting home hardening for insurance renewal" },
      { slug: "passing-cal-fire-defensible-space-inspection-anderson-ca", title: "Passing a CAL FIRE defensible space inspection" },
      { slug: "chico-ca-siding-california-chapter-7a-wildfire-zones", title: "Siding and California Chapter 7A wildfire zones" },
    ],
  },
  {
    id: "siding",
    title: "Siding guides",
    icon: Home,
    intro: "Choosing, pricing and maintaining siding for hot, fire-prone climates.",
    guides: [
      { slug: "siding-cost-redding-ca-2026", title: "Siding cost in Redding, CA (2026)" },
      { slug: "redding-ca-siding-replacement-quote-cost-factors", title: "Understanding a siding replacement quote" },
      { slug: "james-hardie-siding-vs-vinyl", title: "James Hardie siding vs. vinyl" },
      { slug: "stucco-vs-fiber-cement-siding-red-bluff-wildfire", title: "Stucco vs. fiber cement for wildfire areas" },
      { slug: "signs-you-need-new-siding-northern-california", title: "Signs you need new siding" },
      { slug: "red-bluff-dry-rot-siding-signs", title: "Spotting dry rot in siding" },
      { slug: "commercial-siding-northern-california-guide", title: "Commercial siding in Northern California" },
      { slug: "metal-panels-vs-fiber-cement-commercial-siding-chico-ca", title: "Metal panels vs. fiber cement for commercial buildings" },
    ],
  },
];

const BOILERPLATE = `${BUSINESS.name} is a licensed exterior contractor (CA License #${BUSINESS.license}) based in Redding, California. The company builds custom decks, installs siding, and hardens homes against wildfire across Shasta, Tehama, Butte and Siskiyou counties.`;
const LINK_SNIPPET = `<a href="${BUSINESS.url}/">${BUSINESS.name}, deck builder and siding contractor in Redding, CA</a>`;

const CopyBlock = ({ label, text }: { label: string; text: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the text is still selectable */
    }
  };
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-slate-700">{label}</span>
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 font-mono">{text}</pre>
    </div>
  );
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Homeowner Resources: Decks, Siding and Wildfire Hardening",
  "url": `${BUSINESS.url}/resources`,
  "publisher": { "@id": BUSINESS_ID },
  "hasPart": sections.flatMap(s => s.guides.map(g => ({ "@type": "Article", "headline": g.title, "url": `${BUSINESS.url}${guideHref(g.slug)}` }))),
};

const Resources = () => (
  <div className="min-h-screen bg-white">
    <SEO
      title="Deck, Siding & Fire Hardening Guides"
      description="Free guides for Northern California homeowners on deck costs, permits, siding, Zone 0 rules and wildfire hardening, from a licensed Redding contractor."
      canonical="/resources"
      schema={collectionSchema}
    />
    <Header />

    <main>
      <section className="bg-slate-950 text-white pt-36 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 text-primary text-sm font-semibold mb-6">
            <BookOpen className="w-4 h-4" />
            Free guides
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Homeowner Resources for Northern California</h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Plain-language guides on decks, siding and wildfire hardening for homes in Redding, Shasta County and the North State.
            Free to read, share and link to.
          </p>
        </div>
      </section>

      {/* Checklist callout */}
      <section className="py-12 bg-amber-50 border-b border-amber-100">
        <div className="container mx-auto px-4 max-w-4xl flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div className="flex items-start gap-4">
            <ClipboardCheck className="w-8 h-8 text-amber-600 shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-slate-900">Free Fire Hardening Checklist</h2>
              <p className="text-slate-600">A room-by-room checklist of the upgrades that matter most before fire season.</p>
            </div>
          </div>
          <Link to="/fire-hardening-checklist" className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-6 py-3 font-semibold hover:bg-slate-800">
            <Download className="w-4 h-4" /> Get the checklist
          </Link>
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className={`py-20 ${i % 2 ? 'bg-slate-50' : 'bg-white'}`}>
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <s.icon className="w-7 h-7 text-primary" />
              {s.title}
            </h2>
            <p className="text-slate-600 mb-8">{s.intro}</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {s.guides.map(g => (
                <li key={g.slug}>
                  <Link to={guideHref(g.slug)} className="block h-full rounded-xl border border-slate-200 bg-white px-5 py-4 font-medium text-slate-800 hover:border-primary hover:text-primary transition-colors">
                    {g.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Link to us kit */}
      <section id="link-to-us" className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 flex items-center gap-3">
            <Link2 className="w-7 h-7 text-primary" />
            For partners, suppliers and directories
          </h2>
          <p className="text-slate-600 mb-10">
            Listing us on your website, in a supplier directory, or in a guide? Please use the details below so our name,
            address and phone match everywhere. You are welcome to link to any guide on this page.
          </p>
          <div className="grid gap-8">
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-slate-200 p-5">
                <div className="font-semibold text-slate-900 mb-2">Business details</div>
                <div className="text-slate-600 space-y-1">
                  <div>{BUSINESS.name}</div>
                  <div>{ADDRESS_ONE_LINE}</div>
                  <div>{BUSINESS.phoneDisplay}</div>
                  <div>{BUSINESS.url.replace('https://', '')}</div>
                  <div>CA License #{BUSINESS.license}</div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-5">
                <div className="font-semibold text-slate-900 mb-2">Logo</div>
                <img src={BUSINESS.logo} alt={`${BUSINESS.name} logo`} className="h-16 w-auto mb-3 bg-slate-900 rounded p-2" loading="lazy" />
                <a href={BUSINESS.logo} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
                  <Download className="w-4 h-4" /> Open full-size logo
                </a>
              </div>
            </div>
            <CopyBlock label="Short description" text={BOILERPLATE} />
            <CopyBlock label="Link (HTML)" text={LINK_SNIPPET} />
          </div>
        </div>
      </section>

      <CTASection title="Have a question about your home?" description="Talk to a licensed Redding contractor. Free estimates." />
    </main>

    <Footer />
  </div>
);

export default Resources;
