/**
 * Community pages ("pergola + community" searches, gap #1 in docs/COMPETITOR-KEYWORD-GAPS.md).
 * Rules: no invented projects, prices or community rules. Master developers named here are public
 * knowledge; approval steps are described as typical and the reader is told to confirm with their
 * community management. Projects only appear when ecopergola.ae publishes the location.
 */
import type { Service } from './services';

const L = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const APPROVAL = L('/guides/pergola-approval-dubai-communities/', 'pergola approval guide');
const COST = L('/guides/pergola-cost-dubai/', 'pergola cost guide');

export const AREAS: Service[] = [
  {
    slug: 'dubai-hills-estate-pergolas',
    category: 'areas',
    area: 'Dubai Hills Estate',
    navLabel: 'Dubai Hills Estate',
    h1: 'Pergolas in Dubai Hills Estate for villas and townhouses',
    metaTitle: 'Pergola Dubai Hills Estate | Louvered & Glass Pergolas',
    metaDescription:
      'Aluminium, louvered and glass-roof pergolas for Dubai Hills Estate villas and townhouses, designed to suit the modern architecture and community approval.',
    eyebrow: 'Dubai communities',
    lede:
      'Dubai Hills Estate is one of the newer master communities, built around the golf course and the central park. The homes are modern and clean-lined, and many gardens are compact, so a pergola has to look like it belongs to the house.',
    keyword: 'pergola dubai hills',
    illustration: { roof: 'louvres', sides: 'open', scene: 'villa', lights: true },
    highlights: [
      { t: 'Modern lines', d: 'Slim profiles and flat roofs that match contemporary villa design.' },
      { t: 'Compact gardens', d: 'Wall-mounted layouts that keep the lawn and pool area free.' },
      { t: 'Approval drawings', d: 'Plans and elevations prepared for your community submission.' },
    ],
    sections: [
      {
        h: 'The homes and outdoor spaces in Dubai Hills Estate',
        html: `<p>Dubai Hills Estate was developed by Emaar together with Meraas, and it mixes standalone villas, townhouses and apartment buildings. Most villas and townhouses have a rear garden off the living room, and many larger villas add a pool, a side yard and a roof terrace. The architecture is mostly contemporary: flat roofs, large glazing, white or grey render and dark frames.</p>
<p>That style suits aluminium well. A pergola in the same RAL colour as the window frames, with a flat louvered or solid roof and concealed gutters, reads as part of the house rather than an add-on.</p>`,
      },
      {
        h: 'Which pergola suits a Dubai Hills garden',
        html: `<ul>
<li><strong>Townhouse gardens:</strong> a wall-mounted ${L('/pergolas/louvered-pergolas/', 'louvered pergola')} off the living room gives full shade when closed and lets the garden breathe when open, without posts in the middle of a small lawn.</li>
<li><strong>Larger villas:</strong> a freestanding pergola by the pool, or a long terrace pergola with ${L('/pergolas/motorized-pergolas/', 'motorized blades')}, LED lighting and fans.</li>
<li><strong>Roof terraces:</strong> a ${L('/applications/rooftop-terrace-pergolas/', 'rooftop pergola')} anchored to the slab, checked for wind and fixed without damaging the waterproofing.</li>
<li><strong>Year-round rooms:</strong> a ${L('/glass-aluminium/glass-rooms/', 'glass room')} or ${L('/glass-aluminium/sliding-glass-enclosures/', 'sliding glass')} on a louvered roof, where the community allows enclosed structures.</li>
</ul>`,
      },
      {
        h: 'Approvals in Dubai Hills Estate',
        html: `<p>As in most master-planned communities, adding a pergola or glass room usually needs approval from the community or developer before work starts. Requirements such as maximum height, setbacks from the boundary, colours and whether sides may be enclosed can differ between sub-communities and change over time, so always check the current rules with your community management.</p>
<p>We prepare the drawings normally requested (site plan, plan, elevations and specification) so your submission is clear. Our ${APPROVAL} explains the typical steps.</p>`,
      },
      {
        h: 'Planning tips for Dubai Hills homes',
        html: `<p>Many Dubai Hills gardens face the park or golf course, so think about the view from inside: keep posts out of the line of the main windows. On newer homes, check where existing irrigation, garden lighting and pool equipment run before footings are placed. If your terrace faces west, plan zip screens or glass on that side from the start, because the low afternoon sun is what makes a terrace unusable in summer. For budgeting, see our ${COST}.</p>`,
      },
    ],
    faqs: [
      { q: 'Do you install pergolas in Dubai Hills Estate?', a: 'Yes. We design, fabricate and install aluminium, louvered, motorized and glass-roof pergolas and glass rooms for villas and townhouses across Dubai Hills Estate.' },
      { q: 'Do I need approval for a pergola in Dubai Hills?', a: 'Usually, yes. Most master communities ask for an application with drawings before a pergola is installed. Check the current requirements with your community management. We prepare the drawings for you.' },
      { q: 'Which pergola is best for a townhouse garden?', a: 'A wall-mounted louvered pergola often works well, because it needs fewer posts and gives adjustable shade. For a lower budget, a fixed slatted or solid roof also works well.' },
    ],
    related: ['louvered-pergolas', 'villa-pergolas', 'glass-rooms'],
    waMessage: 'Hello, I am looking for a pergola in Dubai Hills Estate.',
  },
  {
    slug: 'arabian-ranches-pergolas',
    category: 'areas',
    area: 'Arabian Ranches',
    navLabel: 'Arabian Ranches',
    h1: 'Pergolas in Arabian Ranches for family villa gardens',
    metaTitle: 'Pergola Arabian Ranches | Villa & Garden Pergolas Dubai',
    metaDescription:
      'Aluminium and louvered pergolas for Arabian Ranches 1, 2 and 3 villas: garden lounges, poolside shade and car ports in colours that suit the community style.',
    eyebrow: 'Dubai communities',
    lede:
      'Arabian Ranches is one of Dubai’s established family communities, with mature gardens, pools and a quieter, greener feel. Pergolas here are mostly about making the garden usable for more months of the year.',
    keyword: 'pergola arabian ranches',
    illustration: { roof: 'slats', sides: 'open', scene: 'garden' },
    highlights: [
      { t: 'Suits the style', d: 'Warm colours and proportions for Arabian and Mediterranean-style villas.' },
      { t: 'Garden first', d: 'Footings planned around mature trees, irrigation and lawns.' },
      { t: 'Dust aware', d: 'Roofs and gutters chosen for easy cleaning near the desert edge.' },
    ],
    sections: [
      {
        h: 'Villas and gardens in Arabian Ranches',
        html: `<p>Arabian Ranches is an Emaar community, now spread across Arabian Ranches, Arabian Ranches 2 and Arabian Ranches 3. The original phases have Spanish, Mediterranean and Arabian-style villas with pitched roofs, arches and warm sand colours, set in mature gardens. The newer phases are more contemporary. Many homes have a covered patio that is too small for family gatherings, which is often where a pergola starts.</p>`,
      },
      {
        h: 'Matching a pergola to the villa',
        html: `<p>On the older, traditional-style villas, a pergola in a warm sand, bronze or wood-effect finish usually blends better than stark white or black. Beam depths and post sizes are kept in proportion with the arches and columns of the house. On contemporary Ranches 2 and 3 homes, a flat ${L('/pergolas/louvered-pergolas/', 'louvered roof')} in grey or black matching the frames is more common. Our guide to ${L('/guides/choosing-a-pergola-colour/', 'choosing a pergola colour')} explains the options.</p>`,
      },
      {
        h: 'Pergola ideas for Ranches gardens',
        html: `<ul>
<li>Extending the existing patio with a wall-mounted pergola so the whole family can sit outside.</li>
<li>A freestanding ${L('/applications/garden-pergolas/', 'garden pergola')} at the far end of the lawn, often with a slatted roof and climbing plants.</li>
<li>Shade for loungers beside the pool. See ${L('/applications/poolside-pergolas/', 'poolside pergolas')}.</li>
<li>A ${L('/applications/car-parking-pergolas/', 'car parking pergola')} on the driveway, finished in the same colour as the garden pergola.</li>
</ul>`,
      },
      {
        h: 'Dust, sand and approvals',
        html: `<p>Being close to the desert, Arabian Ranches gardens collect fine sand. Louvered roofs and gutters need a rinse from time to time, and slatted roofs are the easiest to keep clean. Our ${L('/guides/pergola-maintenance-dubai/', 'pergola maintenance guide')} covers simple care.</p>
<p>Community approval is normally needed before a pergola goes up, and design rules can differ between phases. Check the current process with your community management. We prepare the drawings; see our ${APPROVAL}.</p>`,
      },
    ],
    faqs: [
      { q: 'Do you build pergolas in Arabian Ranches 2 and 3 as well?', a: 'Yes. We work across Arabian Ranches, Arabian Ranches 2 and Arabian Ranches 3, and design each pergola to suit the style of the villa.' },
      { q: 'Which colour pergola suits an Arabian Ranches villa?', a: 'On the traditional-style villas, warm sand, bronze or wood-effect finishes usually blend best. On the contemporary phases, grey or black to match the window frames is common. Check any colour rules with your community.' },
      { q: 'Can a pergola be fixed to the existing patio roof?', a: 'Sometimes. It depends on the structure of the patio and the wall. Often a pergola is fixed to the main wall and runs alongside or beyond the patio instead. We check this on a site visit.' },
    ],
    related: ['garden-pergolas', 'villa-pergolas', 'fixed-roof-pergolas'],
    waMessage: 'Hello, I am looking for a pergola in Arabian Ranches.',
  },
  {
    slug: 'palm-jumeirah-pergolas',
    category: 'areas',
    area: 'Palm Jumeirah',
    navLabel: 'Palm Jumeirah',
    h1: 'Pergolas on Palm Jumeirah for beachfront villas and terraces',
    metaTitle: 'Pergola Palm Jumeirah | Villa & Penthouse Terrace Pergolas',
    metaDescription:
      'Aluminium, louvered and glass pergolas for Palm Jumeirah villas and penthouse terraces, with finishes and fixings chosen for sea air, wind and salt.',
    eyebrow: 'Dubai communities',
    lede:
      'Palm Jumeirah homes sit right on the water. That brings the views everyone wants, and also salt air, humidity and wind that a pergola has to be designed for.',
    keyword: 'pergola palm jumeirah',
    illustration: { roof: 'louvres', sides: 'glass', scene: 'pool' },
    highlights: [
      { t: 'Built for sea air', d: 'Finishes and fixings discussed with salt and humidity in mind.' },
      { t: 'Wind checked', d: 'Structure and roof chosen for open, exposed beachfront plots.' },
      { t: 'Views kept', d: 'Slim posts and glass that keep the sea view open.' },
    ],
    sections: [
      {
        h: 'Homes on the Palm',
        html: `<p>Palm Jumeirah, developed by Nakheel, has villas on the fronds with private beach access, as well as apartment buildings and penthouses on the trunk and crescent. Villa gardens usually run from the house to the beach, with a pool in between. Penthouses and apartments have large terraces that face the sea and the wind.</p>`,
      },
      {
        h: 'Designing for salt, humidity and wind',
        html: `<p>Sea air is harder on outdoor structures than the inland desert. Aluminium does not rust, which is why it is the usual choice here, but the details matter: a good-quality powder coat, stainless steel fixings, and drainage that does not leave water standing in the profiles. Rinsing the frame with fresh water from time to time keeps salt from building up.</p>
<p>Beachfront plots and high terraces are also exposed to wind. We size the structure and choose the roof for the site, and on motorized louvered roofs a wind sensor can open the blades in strong gusts to reduce the load. See ${L('/pergolas/motorized-pergolas/', 'motorized pergolas')}.</p>`,
      },
      {
        h: 'Pergola ideas for Palm Jumeirah homes',
        html: `<ul>
<li>A ${L('/applications/poolside-pergolas/', 'poolside pergola')} between the pool and the beach, low enough to keep the sea view.</li>
<li>A ${L('/pergolas/louvered-pergolas/', 'louvered pergola')} off the living room for shade at lunch and open sky in the evening.</li>
<li>${L('/glass-aluminium/sliding-glass-enclosures/', 'Sliding glass')} on the windward side, to block wind and sand while keeping the view.</li>
<li>A ${L('/applications/rooftop-terrace-pergolas/', 'terrace pergola')} for penthouses, where the building allows it.</li>
</ul>`,
      },
      {
        h: 'Approvals on Palm Jumeirah',
        html: `<p>Villas usually need approval from the community or developer before a pergola is installed. For apartments and penthouses, the building management’s rules apply first, and many buildings restrict structures on terraces. Check before you design. We prepare the drawings for your submission; see our ${APPROVAL}.</p>`,
      },
    ],
    faqs: [
      { q: 'Will an aluminium pergola corrode on the Palm?', a: 'Aluminium does not rust. With a good powder coat, stainless fixings and an occasional fresh-water rinse, it holds up well in sea air. Tell us how close to the water you are, so finishes and fixings can be chosen for it.' },
      { q: 'Can a pergola handle the wind on a beachfront plot?', a: 'Yes, if it is designed for the site. We size the structure for exposure, and a motorized louvered roof can have a wind sensor that opens the blades in strong gusts.' },
      { q: 'Can I put a pergola on my Palm Jumeirah penthouse terrace?', a: 'It depends on your building’s rules. Many buildings restrict terrace structures, so ask building management first. If allowed, we design it around the slab and waterproofing.' },
    ],
    related: ['poolside-pergolas', 'louvered-pergolas', 'sliding-glass-enclosures'],
    waMessage: 'Hello, I am looking for a pergola on Palm Jumeirah.',
  },
  {
    slug: 'damac-hills-pergolas',
    category: 'areas',
    area: 'DAMAC Hills',
    navLabel: 'DAMAC Hills',
    h1: 'Pergolas in DAMAC Hills for golf-course villas and townhouses',
    metaTitle: 'Pergola DAMAC Hills Dubai | Villa & Townhouse Pergolas',
    metaDescription:
      'Louvered, aluminium and glass-roof pergolas for DAMAC Hills villas and townhouses, planned for golf-course views, privacy and community approval.',
    eyebrow: 'Dubai communities',
    lede:
      'DAMAC Hills is built around a championship golf course, and many homes back onto fairways or open green space. A good pergola here frames the view, adds privacy and makes the back garden usable in the heat.',
    keyword: 'pergola damac hills',
    illustration: { roof: 'louvres', sides: 'half', scene: 'villa' },
    highlights: [
      { t: 'View and privacy', d: 'Screens placed where neighbours look in, open where the view is.' },
      { t: 'Townhouse friendly', d: 'Wall-mounted pergolas sized for narrower gardens.' },
      { t: 'Approval ready', d: 'Drawings prepared for your community submission.' },
    ],
    sections: [
      {
        h: 'Homes in DAMAC Hills',
        html: `<p>DAMAC Hills, originally launched as Akoya by DAMAC, is a large community by DAMAC Properties built around the Trump International Golf Club. It has villas, townhouses and apartments, with many homes overlooking the course or parks. Gardens range from narrow townhouse plots to large villa gardens with pools.</p>`,
      },
      {
        h: 'Balancing the view with privacy',
        html: `<p>Homes that back onto the golf course or a park want to keep the view open, while neighbours on either side can look straight into the garden. One way to get both is an open front with privacy on the sides: vertical aluminium louvres, zip screens or ${L('/glass-aluminium/sliding-glass-enclosures/', 'sliding glass')} on one or both side bays. Place the posts so they do not block the main view from the living room.</p>`,
      },
      {
        h: 'Pergola ideas for DAMAC Hills homes',
        html: `<ul>
<li>A wall-mounted ${L('/pergolas/louvered-pergolas/', 'louvered pergola')} across the back of a townhouse.</li>
<li>A ${L('/pergolas/fixed-roof-pergolas/', 'solid roof pergola')} over a barbecue and dining area, with downlights and fans.</li>
<li>A ${L('/pergolas/glass-roof-pergolas/', 'glass roof pergola')} where the garden is small and the room behind needs daylight.</li>
<li>A ${L('/applications/car-parking-pergolas/', 'car parking pergola')} on the driveway.</li>
</ul>`,
      },
      {
        h: 'Approvals and planning',
        html: `<p>Like other master communities, DAMAC Hills normally requires approval before a pergola or enclosure is installed, and rules can differ by cluster. Check the current process with your community management. We prepare the drawings; see our ${APPROVAL}. For what drives the budget, see the ${COST}.</p>`,
      },
    ],
    faqs: [
      { q: 'Do you install pergolas in DAMAC Hills?', a: 'Yes. We design and install aluminium, louvered, motorized and glass-roof pergolas for villas and townhouses across DAMAC Hills.' },
      { q: 'How can I get privacy from neighbours under a pergola?', a: 'Add side screens, vertical aluminium louvres or sliding glass on the sides that face neighbours, and leave the view side open. We plan this with the pergola so the details line up.' },
      { q: 'Do I need approval in DAMAC Hills?', a: 'Usually, yes. Check the current requirements with your community management. We prepare the drawings for your application.' },
    ],
    related: ['louvered-pergolas', 'villa-pergolas', 'sliding-glass-enclosures'],
    waMessage: 'Hello, I am looking for a pergola in DAMAC Hills.',
  },
  {
    slug: 'emirates-hills-pergolas',
    category: 'areas',
    area: 'Emirates Hills',
    navLabel: 'Emirates Hills',
    h1: 'Custom pergolas and glass rooms for Emirates Hills villas',
    metaTitle: 'Pergola Emirates Hills | Custom Luxury Pergolas Dubai',
    metaDescription:
      'Bespoke aluminium, louvered and glass pergolas and glass rooms for Emirates Hills villas, designed with your architect around large plots and the golf course.',
    eyebrow: 'Dubai communities',
    lede:
      'Emirates Hills villas are individually designed homes on large plots along the golf course and lakes. A pergola here should be designed as part of the house, together with the architect or landscape designer if you have one.',
    keyword: 'pergola emirates hills',
    illustration: { roof: 'louvres', sides: 'glass', scene: 'villa', lights: true, motor: true },
    highlights: [
      { t: 'Bespoke design', d: 'Large spans, custom profiles and mixed roof bays.' },
      { t: 'Works with architects', d: 'We turn the architect’s design into fabrication drawings.' },
      { t: 'Smart control', d: 'Motorized roofs, sensors, lighting and screens on one control.' },
    ],
    sections: [
      {
        h: 'Large plots, individual homes',
        html: `<p>Emirates Hills, developed by Emaar around the Montgomerie golf course, is made up of large plots where owners build their own villas. No two homes are alike, and outdoor spaces are generous: long terraces, pool decks, majlis areas, outdoor kitchens and roof terraces. A pergola is usually one of several outdoor structures and should share a design language with the rest.</p>`,
      },
      {
        h: 'Designing with your architect',
        html: `<p>On a villa like this, an architect, landscape designer or main contractor is often already involved. We can work from their design: we review the intent, then prepare fabrication drawings that solve the structure, drainage, cable routes and fixing details without changing the look. See ${L('/pergolas/custom-pergolas/', 'custom pergolas')} for how this works.</p>`,
      },
      {
        h: 'What works on a large villa plot',
        html: `<ul>
<li>Long ${L('/pergolas/motorized-pergolas/', 'motorized louvered roofs')} with rain and wind sensors and integrated LED.</li>
<li>${L('/glass-aluminium/glass-rooms/', 'Glass rooms')} that work as garden lounges or a summer majlis, with air conditioning.</li>
<li>A ${L('/applications/poolside-pergolas/', 'poolside pergola')} for shaded loungers and an outdoor kitchen.</li>
<li>Multi-car ${L('/applications/car-parking-pergolas/', 'car parking pergolas')} in the same finish as the house.</li>
</ul>`,
      },
      {
        h: 'Approvals in Emirates Hills',
        html: `<p>Structures in Emirates Hills normally need approval from the community or developer, and larger works may also involve the owner’s consultant. Check the current process early, because it can shape the design. We prepare the pergola drawings for the submission; see our ${APPROVAL}.</p>`,
      },
    ],
    faqs: [
      { q: 'Can you build a pergola to my architect’s design?', a: 'Yes. We review the design and prepare fabrication drawings, and flag anything that needs adjusting for structure, drainage or fixing.' },
      { q: 'Can a large pergola have one wide span without middle posts?', a: 'Often, yes, with deeper beams, but it depends on the span, the roof type and the wind exposure. Wide spans add cost, so compare the options with and without a middle post.' },
      { q: 'Can the pergola connect to our home automation?', a: 'Many motor systems can be linked to home automation. Compatibility depends on the system, so we confirm it with your automation contractor before ordering.' },
    ],
    related: ['custom-pergolas', 'motorized-pergolas', 'glass-rooms'],
    waMessage: 'Hello, I am looking for a pergola for a villa in Emirates Hills.',
  },
  {
    slug: 'jumeirah-park-pergolas',
    category: 'areas',
    area: 'Jumeirah Park',
    navLabel: 'Jumeirah Park',
    h1: 'Pergolas in Jumeirah Park for large family villas',
    metaTitle: 'Pergola Jumeirah Park Dubai | Villa Garden Pergolas',
    metaDescription:
      'Aluminium and louvered pergolas for Jumeirah Park villas: garden lounges, poolside shade, glass rooms and car ports for Legacy, Regional and Heritage homes.',
    eyebrow: 'Dubai communities',
    lede:
      'Jumeirah Park has some of the larger villa plots in new Dubai, with wide gardens that often go unused in summer. A well-placed pergola turns that space into an outdoor living room.',
    keyword: 'pergola jumeirah park',
    illustration: { roof: 'louvres', sides: 'open', scene: 'garden', lights: true },
    highlights: [
      { t: 'Big gardens', d: 'Freestanding and wall-mounted pergolas sized to large plots.' },
      { t: 'Matched to the style', d: 'Finishes chosen for Legacy, Regional or Heritage villas.' },
      { t: 'Whole-garden plan', d: 'Terrace, pool and car port designed as one.' },
    ],
    sections: [
      {
        h: 'Villas and plots in Jumeirah Park',
        html: `<p>Jumeirah Park is a Nakheel villa community behind Jumeirah Lakes Towers, next to Jumeirah Islands and The Meadows. Villas come in several styles, known as Legacy, Regional and Heritage, and the plots are generous, with large gardens and space for a pool. Many owners have extended or rebuilt their villas, so the outdoor spaces vary a lot from house to house.</p>`,
      },
      {
        h: 'Making a large garden usable',
        html: `<p>With a big garden, the question is where people will actually sit. A pergola directly off the living room is used most, because it is easy to reach. A second, freestanding ${L('/applications/garden-pergolas/', 'garden pergola')} by the pool or at the end of the lawn becomes a destination for evenings and gatherings. Plan both together so colours and roof lines match.</p>`,
      },
      {
        h: 'Matching the villa style',
        html: `<p>Start from the house, not from a catalogue. Villas with traditional details suit warm finishes and slightly heavier beams. Contemporary or rebuilt homes suit slim, flat ${L('/pergolas/louvered-pergolas/', 'louvered roofs')} in grey, black or white. A ${L('/glass-aluminium/glass-rooms/', 'glass room')} is another way to add a garden lounge or summer majlis on a large plot.</p>`,
      },
      {
        h: 'Approvals and planning',
        html: `<p>Pergolas, glass rooms and other garden structures normally need approval from the community or developer. Check the current process with your community management before you finalise the design. We prepare the drawings; see our ${APPROVAL} and ${L('/guides/pergola-planning-checklist/', 'planning checklist')}.</p>`,
      },
    ],
    faqs: [
      { q: 'Do you install pergolas in Jumeirah Park?', a: 'Yes. We design and install aluminium, louvered, motorized and glass-roof pergolas and glass rooms for Jumeirah Park villas.' },
      { q: 'Can we have two pergolas in one garden?', a: 'Yes. A large garden can take one pergola off the house and a second by the pool or lawn. Plan them together so finishes and roof lines match.' },
      { q: 'Is a glass room allowed in Jumeirah Park?', a: 'Enclosed structures usually need community approval and may have extra conditions. Check with your community management first. We prepare drawings for the application.' },
    ],
    related: ['garden-pergolas', 'villa-pergolas', 'glass-rooms'],
    waMessage: 'Hello, I am looking for a pergola in Jumeirah Park.',
  },
];
