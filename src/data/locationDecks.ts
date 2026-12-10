// Deck-specific copy for each location page, keyed by location slug. Each town
// gets its own conditions, permit office and deck advice, so the "deck builder
// in <town>" sections are not one paragraph with the name swapped.

export interface LocationDeckInfo {
  intro: string;
  points: string[];
  /** Who issues deck permits for addresses in this town. */
  permits: string;
  faq: { q: string; a: string };
}

export const locationDecks: Record<string, LocationDeckInfo> = {
  "redding-ca": {
    intro: "Redding is our home base, and most of the decks we build are here. Summers regularly pass 110°F, which cracks and fades wood decks fast, and many west-side and hillside lots need tall, elevated decks to make the most of the view.",
    points: [
      "Composite and PVC boards that stay cooler and do not split in Redding heat",
      "Fortress steel framing for elevated decks on west Redding and hillside lots",
      "Fire-zone compliant materials for homes in the wildland-urban interface",
    ],
    permits: "City of Redding Building Division for addresses inside city limits; Shasta County for unincorporated areas.",
    faq: {
      q: "Do you build decks in Redding, CA?",
      a: "Yes. Redding is our home base and where we build the most decks: new composite and PVC decks, steel-frame elevated decks, deck repair and resurfacing. We pull the City of Redding or Shasta County permit and check whether your address is in a fire hazard zone during the free estimate.",
    },
  },
  "shasta-lake-ca": {
    intro: "Homes in the City of Shasta Lake sit in foothill neighborhoods of oak, grass and brush just south of Shasta Dam. That mix makes ember-resistant decking a smart choice, and sloped lots often call for raised decks.",
    points: [
      "Raised decks on sloped foothill lots, often on steel framing",
      "Decking that meets California's fire-zone rules",
      "Ember-resistant skirting to keep dry grass and leaves out from under the deck",
    ],
    permits: "City of Shasta Lake Building Department for addresses inside city limits; Shasta County for the surrounding area.",
    faq: {
      q: "Do you build and repair decks in Shasta Lake?",
      a: "Yes. Shasta Lake is about 15 minutes from our Redding base. We build new decks, rebuild old ones and resurface decks with composite or PVC boards. We handle the City of Shasta Lake or Shasta County permit for you.",
    },
  },
  "anderson-ca": {
    intro: "Anderson sits on the valley floor south of Redding along the Sacramento River, so decks here face long, hot, dry summers. Ground-level and low decks are common, and low-upkeep boards save a lot of re-staining.",
    points: [
      "Low-maintenance composite and PVC decks for hot valley summers",
      "Resurfacing old wood decks on solid framing to save money",
      "Shade structures and railing upgrades",
    ],
    permits: "City of Anderson Building Department for addresses inside city limits; Shasta County for unincorporated areas.",
    faq: {
      q: "Do you serve Anderson, CA for deck building?",
      a: "Yes. Anderson is a short drive south of our Redding base. We build new decks, repair and resurface existing ones, and help homeowners choose materials that hold up to Anderson's summer heat with little upkeep.",
    },
  },
  "cottonwood-ca": {
    intro: "Cottonwood is rural, with larger lots, ranch and horse properties, and open grassland on the Shasta and Tehama county line. Bigger lots mean bigger decks, and dry grass nearby makes fire-aware materials worth it.",
    points: [
      "Large wraparound and multi-level decks for rural homes",
      "Fire-aware decking and clear, non-combustible space under the deck",
      "Steel framing that will not rot or attract termites",
    ],
    permits: "Shasta County Building Division for most Cottonwood addresses; Tehama County for homes south of the county line.",
    faq: {
      q: "Do you build decks in Cottonwood?",
      a: "Yes. We build and repair decks across Cottonwood and the surrounding rural area, from large wraparound decks to simple ground-level patios. We pull the Shasta County or Tehama County permit depending on which side of the county line you are on.",
    },
  },
  "palo-cedro-ca": {
    intro: "Palo Cedro, east of Redding along Highway 44, is known for wooded, multi-acre lots with oaks and pines. Leaves and needles collect on and under decks, so board spacing, skirting and material choice matter here.",
    points: [
      "Decks designed so leaves and pine needles do not pile up between boards",
      "Ember-resistant skirting and fire-zone compliant decking",
      "Custom decks that fit wooded lots and existing trees",
    ],
    permits: "Shasta County Building Division (Palo Cedro is unincorporated).",
    faq: {
      q: "Do you build decks in Palo Cedro?",
      a: "Yes. Palo Cedro is about 15 minutes east of our Redding base. We build custom decks for wooded lots, repair and resurface older decks, and use materials and details that reduce ember and debris build-up.",
    },
  },
  "red-bluff-ca": {
    intro: "Red Bluff summers are some of the hottest in the North State, and many homes sit on rural property where decks get full sun all day. We have rebuilt cabin decks in the hills outside Red Bluff with TimberTech composite.",
    points: [
      "Heat-tolerant composite and PVC decking",
      "Cabin and rural deck rebuilds",
      "Picture-frame borders and railing upgrades",
    ],
    permits: "City of Red Bluff for addresses inside city limits; Tehama County for rural properties.",
    faq: {
      q: "Do you build decks in Red Bluff?",
      a: "Yes. We have built and rebuilt decks in and around Red Bluff, including composite decks with picture-frame borders and cabin deck rebuilds in the hills. We handle the City of Red Bluff or Tehama County permit.",
    },
  },
  "chico-ca": {
    intro: "Chico has many older neighborhoods where original wood decks are reaching the end of their life. Often the framing is still sound, so resurfacing with composite boards is the best value.",
    points: [
      "Deck resurfacing on solid existing framing",
      "Replacing rotted wood decks with low-maintenance composite",
      "Fire-aware materials for homes near the foothills",
    ],
    permits: "City of Chico Building Division for addresses inside city limits; Butte County for unincorporated areas.",
    faq: {
      q: "Can you resurface or replace an old deck in Chico?",
      a: "Yes. Many Chico decks have worn-out boards on framing that is still solid. We inspect the joists and ledger, fix anything that needs it, and install new composite or PVC boards. If the frame is failing, we rebuild the deck.",
    },
  },
  "oroville-ca": {
    intro: "Foothill homes around Oroville and Lake Oroville often sit on slopes with long views, which means elevated decks. Those decks need solid structure and protection underneath, where embers and debris collect.",
    points: [
      "Elevated decks on sloped foothill lots",
      "Steel framing and enclosed, ember-resistant undersides",
      "Composite decking that handles heat and sun",
    ],
    permits: "City of Oroville for addresses inside city limits; Butte County for foothill and unincorporated areas.",
    faq: {
      q: "Do you build elevated decks in Oroville?",
      a: "Yes. Many Oroville foothill homes need raised decks. We design the footings and framing for the slope, often with steel framing, and protect the area under the deck from embers and debris.",
    },
  },
  "paradise-ca": {
    intro: "Many Paradise homes are being rebuilt after the 2018 Camp Fire, and new decks on rebuilt homes must meet California's wildfire building code. A deck is often where a home first catches fire, so materials and details matter.",
    points: [
      "Decks for rebuilt homes that meet fire-zone requirements",
      "Steel framing and fire-rated decking",
      "Non-combustible space and ember-resistant skirting under the deck",
    ],
    permits: "Town of Paradise Building Division.",
    faq: {
      q: "What kind of deck should I build on a Paradise rebuild?",
      a: "We recommend fire-rated composite or PVC boards on Fortress steel framing, with a non-combustible area or ember-resistant skirting underneath and metal flashing where the deck meets the house. We make sure the deck meets the Town of Paradise's permit and fire-zone requirements.",
    },
  },
  "magalia-ca": {
    intro: "Magalia's forested lots mean pine needles and leaves land on decks and blow underneath, which is exactly where embers start fires. Higher elevation also brings some winter snow.",
    points: [
      "Board spacing and skirting that keep needles and embers out",
      "Fire-zone compliant decking and steel framing",
      "Decks built for occasional snow loads",
    ],
    permits: "Butte County Building Division (Magalia is unincorporated).",
    faq: {
      q: "Is composite decking a good choice in Magalia?",
      a: "Usually, yes. Composite and PVC boards do not rot in wet winters, need little upkeep, and many lines meet California's fire-zone requirements. Paired with steel framing and ember-resistant skirting, they make a much safer deck for a forested lot.",
    },
  },
  "mount-shasta-ca": {
    intro: "Mount Shasta decks carry real snow loads and go through freeze-thaw cycles all winter. Framing, footings and fasteners have to be designed for local snow, not valley conditions.",
    points: [
      "Framing and footings sized for Siskiyou County snow loads",
      "Boards and fasteners that handle freeze-thaw cycles",
      "Fire-resistant decking for forested mountain lots",
    ],
    permits: "City of Mt. Shasta for addresses inside city limits; Siskiyou County for surrounding areas.",
    faq: {
      q: "Do decks in Mount Shasta need to be built differently?",
      a: "Yes. Decks here must be designed for the local snow load, which is far higher than in Redding. That affects joist size and spacing, beams, footings and railings. We design for Mount Shasta conditions and handle the permit.",
    },
  },
  "northern-california": {
    intro: "Across the North State, decks face the same three problems: summer heat, winter wet, and wildfire embers. We build decks that handle all three, from valley floors to mountain lots.",
    points: [
      "Composite, PVC and steel-frame decks",
      "Fire-zone compliant materials and ember-resistant details",
      "Deck repair, resurfacing and full rebuilds",
    ],
    permits: "We pull the permit from your city or county building department.",
    faq: {
      q: "Which areas do you build decks in?",
      a: "We build decks across Shasta, Tehama, Butte and Siskiyou counties, including Redding, Shasta Lake, Anderson, Cottonwood, Palo Cedro, Red Bluff, Chico, Oroville, Paradise, Magalia and Mount Shasta.",
    },
  },
};
