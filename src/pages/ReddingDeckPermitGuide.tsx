import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, FileText, Flame, Building2, ClipboardCheck, AlertTriangle, ExternalLink, MapPin } from 'lucide-react';
import SEO from '@/components/SEO';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FAQ from '@/components/FAQ';
import CTASection from '@/components/CTASection';
import { FAQItem } from '@/data/faqs';
import { BUSINESS, BUSINESS_ID, BUSINESS_REF } from '@/data/business';
import { locations } from '@/data/locations';
import { locationDecks } from '@/data/locationDecks';

// A standalone, linkable guide: the question homeowners search ("do I need a
// permit for a deck in Redding?") answered in one place, written so the city,
// HOAs, realtors and local blogs can link to it. Every rule here is stated the
// way the code states it, and anything that varies by parcel says "check".
// Keep UPDATED in step with real edits.

const UPDATED = { iso: '2026-12-14', label: 'December 14, 2026' };
const PATH = '/redding-deck-permit-guide';

const exemptConditions = [
  'It is 200 square feet or smaller',
  'No part of the walking surface is more than 30 inches above the ground below it',
  'It is not attached to the house (free-standing, with its own posts and footings)',
  'It does not serve the exit door the code requires for the home',
];

const needsPermit = [
  'Attached to the house with a ledger board',
  'Raised more than 30 inches anywhere, which is common on sloped Redding lots',
  'Bigger than 200 square feet',
  'Steps down from the main back or side door',
  'Rebuilding the frame, posts, beams or footings of an existing deck',
  'Adding a roof, pergola with a solid cover, or hot tub load',
];

const usuallyNoPermit = [
  'Replacing deck boards on a sound frame with the same size and layout',
  'Replacing a few damaged boards or pickets',
  'Cleaning, sanding, staining or sealing',
];

const steps = [
  {
    title: 'Find out who issues your permit',
    text: 'Addresses inside Redding city limits go to the City of Redding Building Division at City Hall, 777 Cypress Avenue. Unincorporated addresses around Redding, such as Palo Cedro, Bella Vista, Shasta and Igo, go to Shasta County. Shasta Lake and Anderson have their own city building departments. Your property tax bill shows whether your parcel is in a city.',
  },
  {
    title: 'Check your fire hazard zone',
    text: 'Look up your address on the State Fire Marshal\'s Fire Hazard Severity Zone map. If your home is in a zone, the deck must meet California\'s wildfire building rules (see below), and the plans need to show compliant materials.',
  },
  {
    title: 'Draw the plans',
    text: 'Plans usually include a site plan (where the deck sits, its size, and distances to property lines), a framing plan (footings, posts, beams, joist size and spacing), how the deck attaches to the house, and railing and stair details. Tall decks, steep slopes and unusual designs may need an engineer\'s calculations.',
  },
  {
    title: 'Submit and pay the fees',
    text: 'The building department reviews the plans, may ask for changes, then issues the permit. Fees depend on the project, so ask the department for a current estimate. Spring is the busiest season, so apply well before your build date.',
  },
  {
    title: 'Build and pass inspections',
    text: 'Expect inspections at key stages, typically footing holes before concrete, framing before the boards go on, and a final inspection. The permit card stays on site until the final is signed off.',
  },
];

const fireRules = [
  'Decking must be noncombustible, ignition-resistant, fire-retardant-treated wood, or a product that has passed the state\'s fire tests for decking. Many composite and PVC boards are tested and listed; check the brand\'s listing for your zone.',
  'Since January 1, 2026, these rules sit in the California Wildland-Urban Interface Code (Title 24, Part 7). Before that they were in Section R337 of the California Residential Code and Chapter 7A of the Building Code, which is why older guides cite those.',
  'Separately, California\'s "Zone 0" rules for the first 5 feet around a home are being phased in. They affect what can sit under and next to a deck, so plan the space under a raised deck now.',
];

const faqs: FAQItem[] = [
  {
    question: 'Do I need a permit to build a deck in Redding, CA?',
    answer: 'Usually, yes. A deck is exempt from a building permit only if it meets all four conditions: 200 square feet or smaller, no more than 30 inches above the ground at any point, not attached to the house, and not serving the home\'s required exit door. Most decks people want, attached decks and raised decks on sloped lots, need a permit from the City of Redding or Shasta County.',
  },
  {
    question: 'Do I need a permit to replace deck boards?',
    answer: 'Replacing boards on a sound frame, with the same size and layout, usually does not need a permit. Replacing posts, beams, joists, footings or the ledger is structural work and usually does. If your home is in a fire hazard zone, new decking still has to meet the wildfire rules even when no permit is needed.',
  },
  {
    question: 'Who issues deck permits in Redding?',
    answer: 'The City of Redding Building Division issues permits for addresses inside city limits. Shasta County\'s Building Division handles unincorporated areas around Redding. Shasta Lake and Anderson have their own city building departments.',
  },
  {
    question: 'Does a free-standing deck need a permit?',
    answer: 'Not always. A free-standing deck is exempt only if it is also 200 square feet or smaller, no more than 30 inches above the ground at any point, and does not serve the required exit door. Being exempt from a permit does not exempt it from the code: setbacks, railings and fire-zone material rules still apply.',
  },
  {
    question: 'What happens if I build a deck without a permit?',
    answer: 'The building department can stop the work, charge extra fees, and require you to open up or remove the deck so it can be inspected. Unpermitted work can also come up when you sell the home and may cause trouble with insurance claims.',
  },
  {
    question: 'Does O\'Brien Mountain Home pull the permit?',
    answer: `Yes. We draw the plans, apply for the City of Redding or Shasta County permit, check your fire hazard zone, and schedule every inspection. We are a licensed California contractor (License #${BUSINESS.license}).`,
  },
];

const permitTowns = locations
  .filter(l => locationDecks[l.slug] && l.slug !== 'northern-california')
  .map(l => ({ slug: l.slug, name: l.name, permits: locationDecks[l.slug].permits }));

const sources = [
  { label: 'Fire Hazard Severity Zone map (Office of the State Fire Marshal)', url: 'https://osfm.fire.ca.gov/fhsz' },
  { label: 'California building codes, Title 24 (Building Standards Commission)', url: 'https://www.dgs.ca.gov/BSC/Codes' },
  { label: 'Shasta County Building Division', url: 'https://www.shastacounty.gov/building/page/general-information' },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Redding Deck Permit Guide",
    "description": "When a deck in Redding, CA needs a building permit, who issues it, what the plans include, and the wildfire rules for decks in fire hazard zones.",
    "url": `${BUSINESS.url}${PATH}`,
    "image": `${BUSINESS.url}/images/site/99cdc4bc.jpg`,
    "datePublished": UPDATED.iso,
    "dateModified": UPDATED.iso,
    "author": BUSINESS_REF,
    "publisher": { "@id": BUSINESS_ID },
    "about": ["Deck building permits", "Redding, California"],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": BUSINESS.url },
      { "@type": "ListItem", "position": 2, "name": "Resources", "item": `${BUSINESS.url}/resources` },
      { "@type": "ListItem", "position": 3, "name": "Redding Deck Permit Guide", "item": `${BUSINESS.url}${PATH}` },
    ],
  },
];

const ReddingDeckPermitGuide = () => (
  <div className="min-h-screen bg-white">
    <SEO
      title="Redding Deck Permit Guide: When You Need One"
      description="Do you need a permit for a deck in Redding, CA? The 4 exemption rules, who issues permits, what plans include, and fire-zone decking rules for 2026."
      canonical={PATH}
      schema={schema}
      ogType="article"
      publishedTime={UPDATED.iso}
      modifiedTime={UPDATED.iso}
    />
    <Header />

    <main>
      <section className="bg-slate-950 text-white pt-36 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav className="text-sm text-slate-400 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Home</Link> <span className="mx-1">/</span>
            <Link to="/resources" className="hover:text-white">Resources</Link> <span className="mx-1">/</span>
            <span className="text-slate-300">Deck permits</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 text-primary text-sm font-semibold mb-6">
            <FileText className="w-4 h-4" />
            Homeowner guide
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Redding Deck Permit Guide</h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            When a deck in Redding needs a building permit, who issues it, what the plans include, and the wildfire
            rules for decks in fire hazard zones. Written by a licensed Redding deck builder.
          </p>
          <p className="text-sm text-slate-400 mt-6">Updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time></p>
        </div>
      </section>

      {/* Quick answer */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="rounded-3xl border-2 border-primary/30 bg-primary/5 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">The short answer</h2>
            <p className="text-slate-700 leading-relaxed mb-6">
              Most decks in Redding need a building permit. Under the California Residential Code, a deck can skip the
              permit only if it meets <strong>all four</strong> of these:
            </p>
            <ul className="space-y-3">
              {exemptConditions.map(c => (
                <li key={c} className="flex items-start gap-3 text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed mt-6">
              No permit doesn't mean no rules. Setbacks from property lines, railing heights and fire-zone material rules
              still apply, and an HOA may need to approve the design too.
            </p>
          </div>
        </div>
      </section>

      {/* Needs / doesn't need */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
              <ClipboardCheck className="w-6 h-6 text-primary" /> Usually needs a permit
            </h2>
            <ul className="space-y-3">
              {needsPermit.map(i => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
              <XCircle className="w-6 h-6 text-slate-400" /> Usually doesn't need one
            </h2>
            <ul className="space-y-3">
              {usuallyNoPermit.map(i => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-500 mt-5">
              In a fire hazard zone, new decking boards still have to meet the wildfire rules, permit or not.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">How to get a deck permit in Redding</h2>
          <p className="text-slate-600 mb-10">Five steps from idea to final sign-off.</p>
          <ol className="space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="w-10 h-10 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{s.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fire zones */}
      <section className="py-20 bg-slate-950 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold mb-3 flex items-center gap-3">
            <Flame className="w-8 h-8 text-primary" /> Decks in fire hazard zones
          </h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            Many Redding neighborhoods, especially on the west side and in the hills, sit in mapped Fire Hazard Severity Zones.
            A deck there has extra material rules, because embers that land on or under a deck can carry fire to the house.
          </p>
          <ul className="space-y-4">
            {fireRules.map(r => (
              <li key={r} className="flex items-start gap-3 text-slate-200 leading-relaxed">
                <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-300 mt-8">
            More on this in our <Link to="/services/fire-hardening" className="text-primary font-semibold hover:underline">fire hardening</Link> service
            and the <Link to="/blog/mount-shasta-fire-resistant-decking-wui-compliance" className="text-primary font-semibold hover:underline">fire-resistant decking guide</Link>.
          </p>
        </div>
      </section>

      {/* Other towns */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-3 flex items-center gap-3">
            <Building2 className="w-8 h-8 text-primary" /> Outside Redding?
          </h2>
          <p className="text-slate-600 mb-8">Who issues deck permits in the other towns we build in.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-5 py-3 font-semibold">Town</th>
                  <th className="px-5 py-3 font-semibold">Permit office</th>
                </tr>
              </thead>
              <tbody>
                {permitTowns.map(t => (
                  <tr key={t.slug} className="border-t border-slate-100 align-top">
                    <td className="px-5 py-4 font-semibold whitespace-nowrap">
                      <Link to={`/locations/${t.slug}`} className="text-primary hover:underline inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />{t.name}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{t.permits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How we handle it */}
      <section className="py-16 bg-amber-50 border-y border-amber-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">We handle the permit for you</h2>
          <p className="text-slate-700 leading-relaxed mb-6">
            When {BUSINESS.name} builds your deck, we draw the plans, check your fire hazard zone, apply for the City of Redding
            or Shasta County permit, and meet the inspector at every stage. You get a signed-off deck and the paperwork to prove it.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center rounded-full bg-primary text-white px-6 py-3 font-semibold hover:bg-primary/90">
              Request a deck estimate
            </Link>
            <Link to="/services/decking" className="inline-flex items-center rounded-full bg-white border border-slate-300 text-slate-900 px-6 py-3 font-semibold hover:bg-slate-50">
              Our deck building service
            </Link>
          </div>
        </div>
      </section>

      <FAQ items={faqs} title="Deck Permit Questions" />

      {/* Sources */}
      <section className="pb-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-lg font-bold text-slate-900 mb-3">Official sources</h2>
          <ul className="space-y-2 text-sm">
            {sources.map(s => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1.5">
                  {s.label} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mt-6 leading-relaxed">
            This guide is general information, not legal advice. Rules change and can differ by parcel, so confirm with your
            building department before you build. Feel free to link to or share this page.
          </p>
        </div>
      </section>

      <CTASection />
    </main>

    <Footer />
  </div>
);

export default ReddingDeckPermitGuide;
