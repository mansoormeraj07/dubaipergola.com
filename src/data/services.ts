import type { IllustrationProps } from '../components/illustration-types';
import { AREAS } from './areas';

export type Category = 'pergolas' | 'glass-aluminium' | 'applications' | 'areas';

export interface Section { h: string; html: string }
export interface Faq { q: string; a: string }

export interface Service {
  slug: string;
  category: Category;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  lede: string;
  area?: string; // community name, for 'areas' pages (Service areaServed)
  keyword: string; // primary keyword, see docs/keyword-mapping.md
  illustration: IllustrationProps;
  highlights: { t: string; d: string }[];
  sections: Section[];
  faqs: Faq[];
  related: string[];
  waMessage: string;
}

export const CATEGORIES: Record<Category, { label: string; path: string; intro: string }> = {
  pergolas: {
    label: 'Pergola systems',
    path: '/pergolas/',
    intro: 'Aluminium pergolas made to measure, from simple slatted shade to motorized louvered roofs.',
  },
  'glass-aluminium': {
    label: 'Glass & aluminium',
    path: '/glass-aluminium/',
    intro: 'Glass rooms and sliding glass enclosures that turn a terrace into a room you can use in summer.',
  },
  applications: {
    label: 'Where we build',
    path: '/applications/',
    intro: 'The same systems behave differently on a rooftop, beside a pool or over a restaurant terrace.',
  },
  areas: {
    label: 'Dubai communities',
    path: '/areas/',
    intro: 'What to plan for when adding a pergola in Dubai Hills, Arabian Ranches, Palm Jumeirah and other villa communities.',
  },
};

export const servicePath = (s: Pick<Service, 'category' | 'slug'>) => `${CATEGORIES[s.category].path}${s.slug}/`;

const L = (href: string, text: string) => `<a href="${href}">${text}</a>`;

const BASE_SERVICES: Service[] = [
  // ───────────────────────────── PERGOLA SYSTEMS ─────────────────────────────
  {
    slug: 'aluminium-pergolas',
    category: 'pergolas',
    navLabel: 'Aluminium pergolas',
    h1: 'Aluminium pergolas in Dubai, made to measure',
    metaTitle: 'Aluminium Pergola Dubai | Made-to-Measure Pergolas',
    metaDescription:
      'Made-to-measure aluminium pergolas in Dubai: slatted, solid, glass or louvered roofs, wall-mounted or freestanding. Free site visit and quote.',
    eyebrow: 'Pergola systems',
    lede:
      'Aluminium is the material most Dubai homeowners end up choosing for outdoor shade, and for good reason. It does not rot, warp or rust, it carries long spans with slim posts, and it can be finished in almost any colour.',
    keyword: 'aluminium pergola dubai',
    illustration: { roof: 'slats', sides: 'open', scene: 'garden' },
    highlights: [
      { t: 'Made to measure', d: 'Every frame is sized to your space, fixing points and roof type.' },
      { t: 'Any RAL colour', d: 'Powder-coated finishes to match window frames, railings or facade.' },
      { t: 'Four roof options', d: 'Slatted, solid, glass or adjustable louvres on the same frame family.' },
    ],
    sections: [
      {
        h: 'Why aluminium works outdoors in Dubai',
        html: `<p>Timber looks warm on day one, but in a climate of strong sun, humidity near the coast and fine sand, it needs regular sanding, sealing and repairs. Steel is strong but needs careful protection against corrosion. Aluminium sits in between: it is light, it does not rust, and with a good powder coat it keeps its colour without repainting.</p>
<p>Because aluminium is light for its strength, a pergola can span wider between posts. That means fewer columns in the way of your seating, your view or the car door.</p>`,
      },
      {
        h: 'Choose the roof first, then the frame',
        html: `<p>The roof decides how the pergola feels and what it can do. We build four types on aluminium frames:</p>
<ul>
<li><strong>Slatted:</strong> fixed aluminium profiles spaced apart for filtered shade and a light look. Shade only, not rain cover. See ${L('/pergolas/fixed-roof-pergolas/', 'fixed and slatted pergolas')}.</li>
<li><strong>Solid roof:</strong> insulated or flat aluminium panels for full shade and rain cover, popular for dining areas and ${L('/applications/car-parking-pergolas/', 'car parking')}.</li>
<li><strong>Glass roof:</strong> laminated glass on an aluminium frame for daylight with rain and dust protection. See ${L('/pergolas/glass-roof-pergolas/', 'glass roof pergolas')}.</li>
<li><strong>Louvered:</strong> rotating aluminium blades that you open for air or close for shade and rain. See ${L('/pergolas/louvered-pergolas/', 'louvered pergolas')}.</li>
</ul>
<p>Not sure which one fits? Our ${L('/pergola-finder/', 'pergola finder')} asks five quick questions and suggests a starting point.</p>`,
      },
      {
        h: 'Wall-mounted or freestanding',
        html: `<p>A wall-mounted pergola is fixed to the house on one side and stands on posts on the other. It is the natural choice over a majlis door, a kitchen terrace or a living-room opening. A freestanding pergola stands on four or more posts and can go anywhere in the garden, beside the pool or on a roof slab.</p>
<p>Which one is possible depends on what is behind the wall, the slab or the paving. That is why we always look at the fixing points on a site visit before we draw anything.</p>`,
      },
      {
        h: 'How to judge the quality of an aluminium pergola',
        html: `<p>Two aluminium pergolas can look the same in a photo and be very different on site. These are the points to check, whoever you buy from:</p>
<ul>
<li><strong>Section size and wall thickness.</strong> Ask for the post and beam sizes and the thickness of the aluminium in millimetres. Thin sections flex on wide spans.</li>
<li><strong>Connections.</strong> Ask how beams join posts. Look for proper internal brackets and stainless steel fasteners. Where steel touches aluminium outdoors, the two should be separated so they do not corrode each other.</li>
<li><strong>Base and wall fixings.</strong> Ask what the posts are anchored to and how the wall fixing is sealed.</li>
<li><strong>Coating.</strong> Ask which powder coat is used and see a physical sample, not only a RAL number.</li>
<li><strong>Drainage.</strong> On a solid, glass or louvered roof, ask where the water comes out and where it goes next.</li>
</ul>
<p>${L('/guides/pergola-kit-or-custom-pergola/', 'Comparing a boxed kit with a made-to-measure pergola')}? The same list shows where most of the difference lies.</p>`,
      },
      {
        h: 'Aluminium near the sea',
        html: `<p>Aluminium does not rust, but salt air can still attack it where the coating is thin, scratched or cut. On the Palm, in Jumeirah and on other coastal plots, the preparation under the colour matters as much as the colour itself. Ask whether the coating includes a pre-treatment meant for coastal sites. QUALICOAT, an international quality label for coated aluminium, has a "Seaside" option for this.</p>
<p>After installation, rinse the frame with fresh water regularly, and have chips and scratches touched up early. The ${L('/guides/pergola-maintenance-dubai/', 'maintenance guide')} has a simple routine.</p>`,
      },
      {
        h: 'Finishes and details that make the difference',
        html: `<p>The difference between an average pergola and a good one is mostly in the details you notice after a year: gutters that drain through the posts instead of dripping on guests, hidden fixings, cable routes for lighting that are designed in rather than added later, and a colour that matches the rest of the house.</p>
<p>We powder-coat the profiles in the RAL colour you choose. Popular choices in Dubai are anthracite grey, matte black, white and bronze tones, but the frame can match whatever your architect specified.</p>`,
      },
      {
        h: 'What affects aluminium pergola prices',
        html: `<p>Because every pergola is made to measure, we do not publish a single price. The main cost drivers are the covered area and the number of posts, the roof type, whether louvres are manual or motorized, extras such as LED lighting, side screens or glass, and how the structure is fixed (ground, wall or roof slab).</p>
<p>For a closer look at how these factors add up, see our ${L('/guides/pergola-cost-dubai/', 'pergola cost guide')}. The fastest way to a realistic budget is to ${L('/quote/', 'send us photos and rough sizes')}. We can give a first estimate, then confirm a firm quotation after measuring on site.</p>`,
      },
    ],
    faqs: [
      { q: 'Is an aluminium pergola better than a wooden one in Dubai?', a: 'For most outdoor spaces in Dubai, yes. Aluminium does not rot, crack or need re-staining, and a powder-coated finish keeps its colour without repainting. Timber can look warmer, which is why some clients choose a wood-effect finish on aluminium instead.' },
      { q: 'Can an aluminium pergola keep the rain out?', a: 'It depends on the roof. Solid, glass and closed louvered roofs keep rain out and drain through integrated gutters. A slatted roof gives shade only.' },
      { q: 'Does an aluminium pergola get hot in the sun?', a: 'The metal warms up in direct sun, and dark colours warm up more than light ones. The comfort underneath depends mostly on the roof type and airflow. A louvered roof can let hot air out, while a solid roof relies on open sides.' },
      { q: 'Does aluminium rust near the sea?', a: 'Aluminium does not rust, but salt can cause surface corrosion where the coating is damaged. Choose a coating with a pre-treatment suited to coastal sites, rinse the frame with fresh water and repair scratches early.' },
      { q: 'Can the pergola match my window frames?', a: 'Yes. We powder-coat the aluminium in the RAL colour you choose, so the pergola can match existing frames, railings or the facade.' },
      { q: 'Do I need approval from my community?', a: 'Many Dubai communities and developers ask for approval before a pergola is installed. Requirements differ by community, so check with your management company. We can prepare the drawings you need for the submission.' },
    ],
    related: ['louvered-pergolas', 'fixed-roof-pergolas', 'villa-pergolas'],
    waMessage: 'Hello, I am interested in an aluminium pergola in Dubai.',
  },
  {
    slug: 'louvered-pergolas',
    category: 'pergolas',
    navLabel: 'Louvered & bioclimatic pergolas',
    h1: 'Louvered and bioclimatic pergolas in Dubai',
    metaTitle: 'Louvered Pergola Dubai | Bioclimatic Aluminium Roofs',
    metaDescription:
      'Louvered (bioclimatic) aluminium pergolas for Dubai villas and terraces. Rotate the blades for shade, airflow or rain cover. Free site visit.',
    eyebrow: 'Pergola systems',
    lede:
      'A louvered pergola has a roof of aluminium blades that rotate. Tilt them open to let warm air escape and a breeze through, angle them against the sun, or close them flat to keep out rain. It is the most flexible outdoor roof you can put over a terrace.',
    keyword: 'louvered pergola dubai',
    illustration: { roof: 'louvres', sides: 'open', scene: 'terrace', lights: true },
    highlights: [
      { t: 'You control the roof', d: 'Open, angle or close the blades through the day and the seasons.' },
      { t: 'Rain cover when closed', d: 'Closed blades shed water into a gutter that drains through the posts.' },
      { t: 'Manual or motorized', d: 'Start with a crank handle, or add a motor, remote and sensors.' },
    ],
    sections: [
      {
        h: 'Louvered or bioclimatic: what is the difference?',
        html: `<p>In practice, nothing. "Bioclimatic" is the name used by many European system makers for a louvered aluminium roof, because the adjustable blades let you manage sun, airflow and rain to suit the climate. When people in Dubai search for a bioclimatic pergola, they are looking for the same thing as a louvered pergola. Eco Pergola has a longer explainer on ${L('https://ecopergola.ae/guides/bioclimatic-pergola-dubai', 'how bioclimatic pergolas work')}.</p>
<p>The idea is simple. Hot air rises and collects under a closed roof. When the blades are open, that air escapes, and the space below feels noticeably fresher than under a solid canopy. When the sun is low, you angle the blades to block it without closing the roof completely.</p>`,
      },
      {
        h: 'How a louvered roof handles a Dubai year',
        html: `<p><strong>Summer afternoons:</strong> blades angled against the sun for shade, with gaps left open so heat can escape. Pair it with ceiling fans or misting if you want to sit out in peak summer.</p>
<p><strong>Winter evenings:</strong> blades open to the sky in the cooler months, or closed to keep the evening damp off the furniture.</p>
<p><strong>The rare rainy day:</strong> blades closed. The edges of each blade form channels that lead water to a perimeter gutter and down through the posts.</p>
<p><strong>Sand and strong wind:</strong> closed blades keep light dust off the table, but in strong gusts many systems are set with the blades open so wind can pass through. Follow the position given in your system's manual. Our ${L('/guides/pergola-wind-and-sandstorms-dubai/', 'wind and sandstorm guide')} explains why.</p>`,
      },
      {
        h: 'Which way should the blades run?',
        html: `<p>This is the question most quotations skip, and it changes how the pergola feels every day. Blades block the sun best when they run across its path, so the direction depends on when you use the space.</p>
<ul>
<li><strong>Blades running east to west</strong> can be tilted against the southern sun. That suits winter lunches and terraces used in the middle of the day.</li>
<li><strong>Blades running north to south</strong> can be tilted against the morning or afternoon sun. That suits a west-facing terrace used before sunset.</li>
</ul>
<p>In midsummer the midday sun in Dubai is almost directly overhead, so nearly closed blades do the work whichever way they run. Close to sunset the sun comes in under the roof, and no blade angle can stop it. For that you need a side screen, a wall or planting on the west side.</p>
<p>Blade direction also affects the structure, because blades can only span so far between two beams. A large roof is usually split into two or more bays, and each bay can be opened separately. Tell us the hours you expect to use the space and we will draw the bays around that.</p>`,
      },
      {
        h: 'Manual control or motorized',
        html: `<p>A manual louvered roof is turned with a crank handle. It is simple and has fewer parts to service. Most clients choose a motor so the roof can be moved with a remote, a wall switch or a home automation system. A motorized roof can also be fitted with rain and wind sensors so it reacts on its own. You can read more on our ${L('/pergolas/motorized-pergolas/', 'motorized pergolas')} page.</p>`,
      },
      {
        h: 'Lighting, screens and glass',
        html: `<p>The frame of a louvered pergola can carry LED strip lighting in the beams, side screens that drop down against low sun, and ${L('/glass-aluminium/sliding-glass-enclosures/', 'sliding glass panels')} that close the sides entirely. Planning these at the start lets us route cables through the profiles so nothing is visible once installed.</p>`,
      },
      {
        h: 'Louvered roof compared with the other roof types',
        html: `<table>
<thead><tr><th scope="col">Roof</th><th scope="col">Shade</th><th scope="col">Rain cover</th><th scope="col">Lets hot air out</th><th scope="col">Upkeep</th></tr></thead>
<tbody>
<tr><th scope="row">Louvered</th><td>Adjustable, up to full</td><td>Yes, when closed</td><td>Yes, when open</td><td>Clean blades, pivots and gutters</td></tr>
<tr><th scope="row">Slatted</th><td>Partial</td><td>No</td><td>Yes, always</td><td>Rinse</td></tr>
<tr><th scope="row">Solid</th><td>Full</td><td>Yes</td><td>Only at the sides</td><td>Rinse, clear the gutter</td></tr>
<tr><th scope="row">Glass</th><td>Depends on the glass and blinds</td><td>Yes</td><td>Only at the sides</td><td>Regular glass cleaning</td></tr>
</tbody>
</table>
<p>If you would set the blades once and leave them, a ${L('/pergolas/fixed-roof-pergolas/', 'fixed roof')} does the same job with fewer parts. If you want daylight in the room behind, compare it with a ${L('/pergolas/glass-roof-pergolas/', 'glass roof')}.</p>`,
      },
      {
        h: 'What affects the price of a louvered pergola',
        html: `<p>We quote each roof after seeing the space, because two pergolas with the same area can cost quite different amounts. For a louvered roof, these are the points that move the price:</p>
<ul>
<li><strong>Number of bays.</strong> Each separately moving bay needs its own blades, gutter and drive.</li>
<li><strong>Clear spans.</strong> Fewer posts mean deeper beams.</li>
<li><strong>Crank or motor.</strong> A motor adds the drive, the controls and electrical work.</li>
<li><strong>Drainage.</strong> Water leaves through the posts and has to go somewhere, so the outlet and floor drain matter.</li>
<li><strong>Sides and lighting.</strong> Screens, glass and LED strips are often quoted separately.</li>
<li><strong>Fixing.</strong> A garden footing, a villa wall and a roof slab are three different jobs.</li>
</ul>
<p>When you compare offers, check that each one states the blade system, the number of bays and motors, where the water drains and who does the electrical work. Our ${L('/guides/pergola-cost-dubai/', 'pergola cost guide')} has a full checklist, or ${L('/quote/', 'send photos and rough sizes')} for a first estimate.</p>`,
      },
      {
        h: 'Where louvered pergolas make the most sense',
        html: `<p>A louvered roof is the most capable option, and usually the most expensive. It earns its cost where the space is used every day and in different ways: an outdoor living room off the main villa, a ${L('/applications/rooftop-terrace-pergolas/', 'rooftop terrace')}, a ${L('/applications/poolside-pergolas/', 'poolside lounge')} or a ${L('/applications/restaurant-hotel-pergolas/', 'restaurant terrace')} that has to work in sun and the occasional shower. For a walkway or a car port, a simpler fixed roof is often the better value.</p>`,
      },
    ],
    faqs: [
      { q: 'Is a bioclimatic pergola the same as a louvered pergola?', a: 'Yes. Bioclimatic is another name for an aluminium pergola with adjustable louvres. The blades rotate to control sun, airflow and rain, which is what the name refers to.' },
      { q: 'Is a louvered pergola waterproof?', a: 'When the blades are closed, rainwater runs into channels and a perimeter gutter, then drains through the posts. It is designed to keep normal rain off the space below. Very heavy, wind-driven rain can still reach the open sides unless you add screens or glass.' },
      { q: 'Does a louvered pergola keep the space cooler?', a: 'It gives full shade when closed and lets hot air escape when the blades are opened. That usually feels fresher than a solid roof. In peak summer, many clients add fans or misting for comfort.' },
      { q: 'How much does a louvered pergola cost in Dubai?', a: 'It depends on the area, the number of louvre bays, the spans between posts, manual or motorized control, and extras such as screens and lighting. It usually costs more than a fixed roof of the same size. Send photos and rough sizes and we can give a first estimate, then a firm quotation after measuring.' },
      { q: 'Which direction should the louvres face?', a: 'It depends on when you use the space. Blades running east to west can be tilted against the southern sun. Blades running north to south can be tilted against morning or afternoon sun, which suits west-facing terraces. We check the orientation on the site visit.' },
      { q: 'What maintenance does it need?', a: 'Rinse the blades and gutters periodically to remove sand and dust, and keep the drainage clear. Motorized roofs benefit from a periodic check of the motor and sensors.' },
      { q: 'Can a louvered pergola be added to an existing terrace?', a: 'Usually, yes. It can be fixed to the wall of the house or stand on its own posts. We check the wall, slab or paving on a site visit to confirm the fixing method.' },
    ],
    related: ['motorized-pergolas', 'rooftop-terrace-pergolas', 'glass-roof-pergolas'],
    waMessage: 'Hello, I am interested in a louvered (bioclimatic) pergola.',
  },
  {
    slug: 'motorized-pergolas',
    category: 'pergolas',
    navLabel: 'Motorized & automatic pergolas',
    h1: 'Motorized and automatic pergolas in Dubai',
    metaTitle: 'Motorized Pergola Dubai | Automatic Louvered Roofs',
    metaDescription:
      'Motorized and smart pergolas in Dubai: louvered aluminium roofs with remote or wall-switch control and optional rain and wind sensors. Made to measure.',
    eyebrow: 'Pergola systems',
    lede:
      'A motorized pergola moves its roof at the press of a button. Add sensors and it becomes automatic, closing when rain starts or opening when the wind picks up, whether you are at home or not.',
    keyword: 'motorized pergola dubai',
    illustration: { roof: 'louvres', sides: 'open', scene: 'terrace', motor: true, lights: true },
    highlights: [
      { t: 'Remote or wall switch', d: 'Move the roof from your seat, or from a switch by the door.' },
      { t: 'Sensor automation', d: 'Optional rain and wind sensors let the roof react on its own.' },
      { t: 'Integrated lighting', d: 'LED lighting can share the same control system.' },
    ],
    sections: [
      {
        h: 'Motorized and automatic are not quite the same',
        html: `<p>A <strong>motorized</strong> pergola has a motor that turns the louvres when you tell it to, with a handheld remote, a wall switch or, on some systems, a phone app or home automation link. An <strong>automatic</strong> pergola goes one step further: sensors tell the roof what to do. A rain sensor closes the blades when it starts to rain. A wind sensor opens them to reduce load in strong gusts.</p>
<p>Both start with the same ${L('/pergolas/louvered-pergolas/', 'louvered aluminium roof')}. The difference is in the control package, which we agree with you before fabrication.</p>`,
      },
      {
        h: 'What each sensor does, and what it does not do',
        html: `<table>
<thead><tr><th scope="col">Sensor</th><th scope="col">What it reacts to</th><th scope="col">Typical response</th><th scope="col">Worth knowing</th></tr></thead>
<tbody>
<tr><th scope="row">Rain</th><td>Water on the sensor</td><td>Closes the blades</td><td>The first drops can fall through before the roof has finished closing</td></tr>
<tr><th scope="row">Wind</th><td>Wind speed or movement</td><td>Moves the blades to the system's safe position, often open</td><td>In a storm with wind and rain, wind protection normally has to come first</td></tr>
<tr><th scope="row">Sun</th><td>Light level</td><td>Angles the blades for shade</td><td>Useful for restaurants and for rooms behind the terrace</td></tr>
</tbody>
</table>
<p>The trigger points and the order of priority are set in the control system, and they differ from one motor brand to another. Ask to see them demonstrated at handover, and ask how to override a sensor by hand. No sensor in this list detects dust, so a sandstorm with little wind still needs you to press the button. Our ${L('/guides/pergola-wind-and-sandstorms-dubai/', 'wind and sandstorm guide')} covers what to do before a storm.</p>`,
      },
      {
        h: 'Is a motor worth it for you?',
        html: `<p>A motor makes sense when the roof will move often, or when nobody is there to move it. Good examples are a terrace used at different times of day, a ${L('/applications/rooftop-terrace-pergolas/', 'rooftop')} exposed to wind, a second home, or a ${L('/applications/restaurant-hotel-pergolas/', 'restaurant terrace')} where staff are busy serving. It also helps where the roof is high and a crank handle would be awkward to use.</p>
<p>A crank is enough for a small roof that you adjust a few times a season. If you are unsure, choose the crank now but ask for the power route to be planned, so there is a cable path if you add a motor later. Not every system can be converted, so check this before you order.</p>`,
      },
      {
        h: 'Power, cabling and where the motor goes',
        html: `<p>A motorized roof needs a power supply at the pergola. On a new build or a renovation this is easy to plan. On an existing terrace, we look at where the nearest supply is and how a cable can reach the post without trenching across your garden. The motor itself sits inside the frame, so it is protected from the sun and out of sight.</p>
<p>The electrical connection should be made by a qualified electrician, and outdoor fittings should be rated for outdoor use. We coordinate this as part of the installation plan.</p>`,
      },
      {
        h: 'Smart-home and lighting control',
        html: `<p>If your villa has a home automation system, ask us early. Some motor systems can be linked so the roof, the pergola lighting and other outdoor devices sit on the same scenes. Which integrations are available depends on the motor system chosen for your project, so we confirm compatibility in the quotation rather than promising it upfront.</p>`,
      },
      {
        h: 'What affects the price of a motorized pergola',
        html: `<p>On top of the ${L('/pergolas/louvered-pergolas/', 'louvered roof itself')}, a motorized pergola adds the motors (usually one for each moving bay), the control unit and remote, any sensors, and the electrical supply to the post. The distance to the nearest supply can matter as much as the motor, especially across a finished garden or a roof.</p>
<p>Ask for these points in writing when you compare quotations:</p>
<ul>
<li>The motor and control brand, and how many motors are included.</li>
<li>Which sensors are included and which are optional.</li>
<li>Who brings power to the pergola and who connects it.</li>
<li>How the motor is reached for service, and who you call.</li>
<li>What the roof does in a power cut, and whether it can be moved by hand.</li>
</ul>
<p>See the ${L('/guides/pergola-cost-dubai/', 'pergola cost guide')} for the other cost factors, or ${L('/quote/', 'send us photos')} for a first estimate.</p>`,
      },
      {
        h: 'Looking after a motorized roof',
        html: `<p>Moving parts in a sandy climate need some care. Keep the blades and gutters clean so nothing grinds in the pivots, and do not force the blades if they meet an obstruction. A periodic service, where the motor, sensors and seals are checked, keeps the roof moving smoothly. We service roofs we have installed, and we can look at existing pergolas too. Our ${L('/guides/pergola-maintenance-dubai/', 'pergola maintenance guide')} lists what to check and when.</p>`,
      },
    ],
    faqs: [
      { q: 'What happens if the power goes off?', a: 'The roof stays in its last position until power returns. Ask us about the specific behaviour of the motor system proposed for your project.' },
      { q: 'Can the roof close by itself when it rains?', a: 'Yes, if a rain sensor is fitted. The sensor signals the motor to close the blades. A wind sensor can also be added so the roof responds to strong gusts.' },
      { q: 'What is the difference between a motorized and an automatic pergola?', a: 'A motorized pergola moves when you press a button. An automatic pergola also has sensors, so the roof can react to rain, wind or sun without you. Both use the same louvered roof, and the difference is the control package.' },
      { q: 'Should I choose a manual or motorized pergola?', a: 'Choose a motor if you will move the roof often, if it is high or exposed to wind, or if nobody is home to adjust it. A crank handle is enough for a small roof that you change a few times a season.' },
      { q: 'What is a smart pergola?', a: 'A smart or automatic pergola is a motorized louvered roof that can respond on its own, using rain, wind or sun sensors, and that is controlled by remote or wall switch. Some motor systems also work with an app or home automation; we confirm this before you order.' },
      { q: 'Can I control the pergola from my phone?', a: 'Some motor systems offer app or home automation control. Compatibility depends on the system, so we confirm it with you before ordering.' },
      { q: 'Can a manual louvered pergola be motorized later?', a: 'Sometimes, depending on the system. It is simpler and neater to plan for a motor from the start, even if you add it later.' },
    ],
    related: ['louvered-pergolas', 'villa-pergolas', 'restaurant-hotel-pergolas'],
    waMessage: 'Hello, I am interested in a motorized pergola.',
  },
  {
    slug: 'fixed-roof-pergolas',
    category: 'pergolas',
    navLabel: 'Fixed & slatted pergolas',
    h1: 'Fixed roof and slatted aluminium pergolas in Dubai',
    metaTitle: 'Fixed Aluminium Pergola Dubai | Slatted & Solid Roofs',
    metaDescription:
      'Fixed aluminium pergolas for Dubai gardens, terraces and car parking: slatted roofs for filtered shade or solid roofs for full cover. Made to measure.',
    eyebrow: 'Pergola systems',
    lede:
      'Not every outdoor space needs a roof that moves. A fixed aluminium pergola is simple, strong and low in maintenance, and it is often the smartest choice for walkways, dining areas and car parking.',
    keyword: 'fixed aluminium pergola dubai',
    illustration: { roof: 'solid', sides: 'open', scene: 'garden' },
    highlights: [
      { t: 'Slatted or solid', d: 'Filtered shade, or full shade with rain cover.' },
      { t: 'Very low upkeep', d: 'No moving parts. Rinse it down and it keeps its finish.' },
      { t: 'Good value per m²', d: 'Usually less costly than glass or louvered roofs of the same size.' },
    ],
    sections: [
      {
        h: 'Slatted pergolas: shade with a lighter look',
        html: `<p>A slatted pergola has fixed aluminium profiles spaced across the roof. The gaps let light through in stripes and keep the structure looking open, which suits gardens, walkways and the edges of a pool. The spacing and depth of the slats decide how much shade you get, so we draw them to suit the orientation of your space.</p>
<p>Slatted roofs do not keep out rain. If you want rain cover as well, look at a solid roof, a ${L('/pergolas/glass-roof-pergolas/', 'glass roof')} or a ${L('/pergolas/louvered-pergolas/', 'louvered roof')}.</p>`,
      },
      {
        h: 'Solid roof pergolas: full shade and rain cover',
        html: `<p>A solid roof uses aluminium panels, sometimes insulated, laid to a slight fall so rainwater drains to a gutter. Underneath you get full shade, which is why solid roofs are a favourite for outdoor dining tables, BBQ areas and ${L('/applications/car-parking-pergolas/', 'car parking pergolas')}. The underside can take recessed lighting or fans.</p>`,
      },
      {
        h: 'Where a fixed pergola is the right call',
        html: `<ul>
<li>Covered walkways between the gate, the car and the front door.</li>
<li>Car ports that match the villa instead of a standard tensile shade.</li>
<li>Outdoor kitchens and dining tables that need dependable shade.</li>
<li>Side gardens and courtyards where you want structure and dappled light.</li>
</ul>
<p>Fixed pergolas also make sense as the first phase of a bigger plan. The frame can be designed so glass panels or screens are added later.</p>`,
      },
    ],
    faqs: [
      { q: 'Does a slatted pergola provide enough shade in summer?', a: 'It gives filtered shade, which takes the edge off the sun but does not block it completely. For full shade, choose a solid, louvered or solar-control glass roof.' },
      { q: 'Can a solid roof pergola have lights?', a: 'Yes. LED downlights or strip lighting can be built into the roof or beams, with cables routed through the profiles.' },
      { q: 'Is a fixed pergola cheaper than a louvered one?', a: 'Generally yes, for the same area, because there are no moving blades or motors. The exact difference depends on size, finishes and extras.' },
    ],
    related: ['aluminium-pergolas', 'car-parking-pergolas', 'garden-pergolas'],
    waMessage: 'Hello, I am interested in a fixed / slatted aluminium pergola.',
  },
  {
    slug: 'glass-roof-pergolas',
    category: 'pergolas',
    navLabel: 'Glass roof pergolas',
    h1: 'Glass roof pergolas in Dubai',
    metaTitle: 'Glass Pergola Dubai | Aluminium & Glass Roof Pergolas',
    metaDescription:
      'Aluminium pergolas with laminated glass roofs for Dubai homes: daylight overhead with protection from rain and dust. Solar-control glass and side glazing options.',
    eyebrow: 'Pergola systems',
    lede:
      'A glass roof keeps the sky above you. It is the pergola to choose when the space sits in front of a living room or kitchen and you do not want to lose daylight indoors.',
    keyword: 'glass pergola dubai',
    illustration: { roof: 'glass', sides: 'open', scene: 'terrace' },
    highlights: [
      { t: 'Daylight indoors', d: 'Shade the terrace without darkening the rooms behind it.' },
      { t: 'Rain and dust cover', d: 'Laminated glass on a sloped aluminium frame with a gutter.' },
      { t: 'Ready for walls', d: 'Add sliding glass sides later to create a glass room.' },
    ],
    sections: [
      {
        h: 'The glass matters more than the frame',
        html: `<p>Clear glass overhead in Dubai can turn a terrace into a greenhouse. That is why the glass specification is the most important decision on a glass pergola. Roof glazing should be laminated, so that if a pane is ever damaged it holds together instead of falling. Tinted or solar-control glass reduces glare and heat gain compared with clear glass while still letting light through.</p>
<p>We recommend glass that suits the orientation of your terrace and confirm the exact specification in the quotation.</p>`,
      },
      {
        h: 'Comfort under a glass roof',
        html: `<p>Even with solar-control glass, a glass roof feels warmer than a solid or louvered roof on a summer afternoon, because it lets more light and some heat through. Many clients combine a glass roof with internal fabric blinds, ceiling fans or misting. On a west-facing terrace, a ${L('/pergolas/louvered-pergolas/', 'louvered roof')} may be the more comfortable option.</p>`,
      },
      {
        h: 'From glass pergola to glass room',
        html: `<p>A glass roof pergola is often the first half of a ${L('/glass-aluminium/glass-rooms/', 'glass room')}. If you think you may want to enclose the space later, tell us at the start. We can size the frame and the gutter details so ${L('/glass-aluminium/sliding-glass-enclosures/', 'sliding glass walls')} fit neatly underneath.</p>`,
      },
      {
        h: 'Cleaning and care',
        html: `<p>Dust settles on glass, so a glass roof needs cleaning to stay clear. We design the slope so rainwater does some of the work, and we can advise on safe access for cleaning, especially on larger roofs.</p>`,
      },
    ],
    faqs: [
      { q: 'Does a glass pergola get hot?', a: 'Warmer than a solid roof, yes. Solar-control or tinted laminated glass reduces heat and glare. Blinds, fans and good ventilation help in summer.' },
      { q: 'What glass is used for a pergola roof?', a: 'Roof glazing should be laminated safety glass. Tints and solar-control coatings are chosen to suit the orientation and how the space will be used.' },
      { q: 'Can a glass pergola become a closed room?', a: 'Yes. Sliding or fixed glass panels can be added to the sides to create a glass room, ideally planned at the start.' },
    ],
    related: ['glass-rooms', 'sliding-glass-enclosures', 'louvered-pergolas'],
    waMessage: 'Hello, I am interested in a glass roof pergola.',
  },
  {
    slug: 'custom-pergolas',
    category: 'pergolas',
    navLabel: 'Custom pergola design',
    h1: 'Custom pergola design in Dubai, drawn for your space',
    metaTitle: 'Custom Pergola Dubai | Bespoke Aluminium Pergola Design',
    metaDescription:
      'Bespoke aluminium pergolas for awkward plots, rooftops, long spans and architect-led villas in Dubai. Drawings, fabrication and installation by one team.',
    eyebrow: 'Pergola systems',
    lede:
      'Some spaces do not fit a catalogue: an L-shaped terrace, a roof with a parapet and a view, a pergola that has to meet a curved wall. Custom design is where an in-house drawing office and workshop matter.',
    keyword: 'custom pergola dubai',
    illustration: { roof: 'louvres', sides: 'half', scene: 'rooftop' },
    highlights: [
      { t: 'Drawn for your space', d: 'Measured on site, drawn to scale before anything is cut.' },
      { t: 'Mix roof types', d: 'Combine louvered and glass bays, or slats and solid panels.' },
      { t: 'Architect friendly', d: 'We work from consultant drawings and specifications.' },
    ],
    sections: [
      {
        h: 'What "custom" actually means here',
        html: `<p>Every pergola we build is made to measure. Custom design goes further: the shape, the roof layout or the way the structure meets the building is designed specifically for your project. That can mean multiple bays with different roofs, a pergola that wraps a corner, a cantilevered edge without front posts where the structure allows, or details that echo the architecture of the villa.</p>`,
      },
      {
        h: 'Working with architects and interior designers',
        html: `<p>If your project has an architect or landscape designer, we work from their drawings and intent, then develop the shop drawings that show exactly how the pergola will be fabricated and fixed. Finishes, colours and lighting positions are agreed with the design team before fabrication.</p>`,
      },
      {
        h: 'The process for a custom pergola',
        html: `<ol>
<li><strong>Brief and site visit:</strong> we measure, check fixing points and listen to how you want to use the space.</li>
<li><strong>Concept and drawings:</strong> layout, roof type and finishes, with an itemised quotation.</li>
<li><strong>Approvals:</strong> drawings for your community or building management if they are required.</li>
<li><strong>Fabrication:</strong> cut, assembled and finished in the workshop.</li>
<li><strong>Installation and handover:</strong> our own crew installs, tests and walks you through it.</li>
</ol>
<p>More detail is on ${L('/process/', 'our process page')}.</p>`,
      },
    ],
    faqs: [
      { q: 'Can you build a pergola from my architect’s design?', a: 'Yes. We review the design and prepare fabrication drawings, and flag anything that needs adjusting for structure, drainage or fixing.' },
      { q: 'Can one pergola have different roof types?', a: 'Yes. For example, a louvered bay over the seating area and a glass bay in front of a window. The frame is designed so the bays meet cleanly.' },
      { q: 'How long does a custom pergola take?', a: 'It depends on design, approvals and size. Fabrication and installation typically take a few weeks after drawings are approved. We confirm the timeline in your quotation.' },
    ],
    related: ['louvered-pergolas', 'rooftop-terrace-pergolas', 'villa-pergolas'],
    waMessage: 'Hello, I would like to discuss a custom pergola design.',
  },

  // ─────────────────────────── GLASS & ALUMINIUM ───────────────────────────
  {
    slug: 'glass-rooms',
    category: 'glass-aluminium',
    navLabel: 'Aluminium glass rooms',
    h1: 'Glass rooms in Dubai: aluminium glass rooms for villas',
    metaTitle: 'Glass Room Dubai | Aluminium Glass Rooms for Villas',
    metaDescription:
      'Aluminium glass rooms in Dubai: a glazed room on your terrace or garden with a glass, solid or louvered roof and sliding glass walls, made to measure.',
    eyebrow: 'Glass & aluminium',
    lede:
      'A glass room is an aluminium-framed room with glass walls, built onto a terrace or into the garden. Open the sliding panels in winter, close them and switch on the AC in summer. It is the closest thing to adding a room without building one.',
    keyword: 'glass room dubai',
    illustration: { roof: 'glass', sides: 'glass', scene: 'garden' },
    highlights: [
      { t: 'Year-round room', d: 'Closed and cooled in summer, opened up in the cooler months.' },
      { t: 'Choice of roof', d: 'Glass for daylight, solid for shade, louvered for both.' },
      { t: 'Slim frames', d: 'Aluminium profiles keep the focus on the view.' },
    ],
    sections: [
      {
        h: 'What a glass room is, and what it is not',
        html: `<p>A glass room combines a pergola-style aluminium structure with glass on the sides and a roof overhead. Done well, it feels like part of the house: a garden lounge, a breakfast room, a space for the children to play out of the sun. It is not a greenhouse. The roof and glass have to be chosen for Dubai's sun, or the room becomes too hot to use for much of the year.</p>`,
      },
      {
        h: 'Choosing the roof',
        html: `<ul>
<li><strong>Glass roof:</strong> maximum daylight. Use laminated solar-control glass and plan for blinds and cooling.</li>
<li><strong>Solid insulated roof:</strong> the coolest option, with downlights in the ceiling. Natural light comes through the walls.</li>
<li><strong>Louvered roof:</strong> open it in winter for an open-air feel, close it in summer. Needs careful detailing where it meets the walls.</li>
</ul>
<p>Read more about each on the ${L('/pergolas/glass-roof-pergolas/', 'glass roof')} and ${L('/pergolas/louvered-pergolas/', 'louvered pergola')} pages.</p>`,
      },
      {
        h: 'Walls: sliding, folding or fixed',
        html: `<p>Most glass rooms use ${L('/glass-aluminium/sliding-glass-enclosures/', 'sliding glass panels')} on the sides that face the garden, so the room can open up. Fixed glass is used where no opening is needed. The choice of system affects how wide the openings can be, how the panels stack, and how well the room seals against dust.</p>`,
      },
      {
        h: 'Cooling, approvals and planning',
        html: `<p>If you want to use the room in summer, plan the air conditioning and power before the glass goes in. A glass room is also more likely than an open pergola to need approval from your community or developer, so check early. We prepare the drawings needed for submission and coordinate with your AC contractor on the details we need to leave for them. Our guide to ${L('/guides/glass-room-cooling-dubai/', 'keeping a glass room cool in Dubai')} covers glass, shading, seals and what your AC contractor needs to know.</p>`,
      },
      {
        h: 'What affects the price of a glass room',
        html: `<p>Every glass room is made to measure, so we quote after seeing the space. These are the things that move the price most:</p>
<ul>
<li><strong>Size and height:</strong> larger spans need stronger beams, and taller panels need heavier glass and tracks.</li>
<li><strong>Roof type:</strong> glass, solid insulated or louvered.</li>
<li><strong>Glass:</strong> single or double glazed, and whether it has a solar-control coating.</li>
<li><strong>How much of it opens:</strong> sliding panels cost more than fixed glass.</li>
<li><strong>Floor and base:</strong> whether the terrace is level and strong enough, or needs work first.</li>
<li><strong>Cooling, power and approvals:</strong> ask every bidder whether these are included, so you compare like with like.</li>
</ul>
<p>${L('/quote/', 'Send us photos and rough sizes')} for a first estimate.</p>`,
      },
    ],
    faqs: [
      { q: 'Can I use a glass room in summer in Dubai?', a: 'Yes, if it is designed for it: a solid or solar-control glass roof, suitable glass on the walls, shading, and air conditioning. Without cooling, a glass room will be too hot in summer.' },
      { q: 'How much does a glass room cost in Dubai?', a: 'It depends on the size, the roof type, the glass, how many sides open, the condition of the floor, and whether cooling and power are included. We give a first estimate from photos and rough sizes, then a firm quotation after measuring on site.' },
      { q: 'Do I need permission to build a glass room?', a: 'Often, yes. Many communities and developers require approval for enclosed structures. Check with your community management. We can prepare the drawings for your application.' },
      { q: 'What is the difference between a glass room and a pergola?', a: 'A pergola is open on the sides. A glass room is enclosed with glass walls, so it can be cooled and used like an indoor room.' },
    ],
    related: ['sliding-glass-enclosures', 'glass-roof-pergolas', 'villa-pergolas'],
    waMessage: 'Hello, I am interested in an aluminium glass room.',
  },
  {
    slug: 'sliding-glass-enclosures',
    category: 'glass-aluminium',
    navLabel: 'Sliding glass enclosures',
    h1: 'Sliding glass enclosures in Dubai for pergolas and terraces',
    metaTitle: 'Sliding Glass Enclosure Dubai | Pergola & Terrace Glass',
    metaDescription:
      'Sliding glass walls that close the sides of a pergola or terrace in Dubai, blocking wind, sand and noise while keeping the view. Aluminium frames made to measure.',
    eyebrow: 'Glass & aluminium',
    lede:
      'Sliding glass panels close the open sides of a pergola or covered terrace. Slide them back on a calm evening, close them when the wind brings sand or the neighbours’ AC units get loud.',
    keyword: 'sliding glass enclosure dubai',
    illustration: { roof: 'louvres', sides: 'glass', scene: 'terrace' },
    highlights: [
      { t: 'Wind and sand', d: 'Close the sides on shamal days without losing the view.' },
      { t: 'Flexible openings', d: 'Panels slide and stack to open as much or as little as you want.' },
      { t: 'Fits new or existing', d: 'Planned with a new pergola, or measured for an existing one.' },
    ],
    sections: [
      {
        h: 'Why enclose a pergola',
        html: `<p>A pergola protects you from above. On many Dubai terraces, though, the problem is from the side: low afternoon sun, wind off the sea on the Palm or the Marina, fine sand, or noise from the road. Glass on the sides solves that without blocking the view, and makes the space usable on more days of the year.</p>`,
      },
      {
        h: 'Sliding systems and how they stack',
        html: `<p>Sliding enclosures run on tracks at the bottom and top. Panels can stack behind each other to one side, or part in the middle. The number of tracks decides how far the opening can go. Frameless-look systems keep the profiles very slim; framed systems are sturdier and generally seal better against dust. We recommend a system once we have seen the space and know how you want to use it. For full-height sliding doors on the house itself, see our sister brand ${L('https://www.ecosmartline.com/sliding-doors-dubai', 'Eco Smart Line')}.</p>`,
      },
      {
        h: 'Details to plan for',
        html: `<ul>
<li><strong>Floor tracks:</strong> recessed tracks avoid a step, but need the floor finish to allow it.</li>
<li><strong>Drainage:</strong> rain that hits the glass needs somewhere to go at the base.</li>
<li><strong>Safety glass:</strong> toughened or laminated glass, as appropriate for the panel size and position.</li>
<li><strong>Cleaning access:</strong> stacking panels should be reachable from both sides.</li>
</ul>`,
      },
    ],
    faqs: [
      { q: 'Can sliding glass be added to my existing pergola?', a: 'Often, yes, if the structure and the floor can take it. We need to see the pergola to check the beams, the posts and the levels.' },
      { q: 'Will a glass enclosure keep sand out?', a: 'It reduces wind-blown sand considerably. No sliding system is completely sealed, so some fine dust can still get in at the tracks.' },
      { q: 'Is a glass enclosure the same as a glass room?', a: 'A glass enclosure closes the sides of an existing roof or pergola. A glass room is designed as a complete enclosed room, often with cooling.' },
    ],
    related: ['glass-rooms', 'louvered-pergolas', 'restaurant-hotel-pergolas'],
    waMessage: 'Hello, I would like sliding glass panels for my pergola / terrace.',
  },

  // ───────────────────────────── APPLICATIONS ─────────────────────────────
  {
    slug: 'villa-pergolas',
    category: 'applications',
    navLabel: 'Villa pergolas',
    h1: 'Villa pergolas in Dubai, designed around the house',
    metaTitle: 'Villa Pergola Dubai | Outdoor Living for Villas',
    metaDescription:
      'Pergolas designed around Dubai villas: majlis terraces, garden lounges, poolside shade and car ports, matched to the architecture and community rules.',
    eyebrow: 'Where we build',
    lede:
      'Most of the pergolas we are asked about are for villas. The best ones feel like they were part of the original design, not an add-on, and they turn the garden into somewhere the family actually spends time.',
    keyword: 'villa pergola dubai',
    illustration: { roof: 'louvres', sides: 'open', scene: 'villa', lights: true },
    highlights: [
      { t: 'Matched to the house', d: 'Colours, lines and proportions that suit the villa’s architecture.' },
      { t: 'Approval ready', d: 'Drawings prepared for community submissions where needed.' },
      { t: 'Whole-garden thinking', d: 'Terrace, pool, BBQ and car port planned as one.' },
    ],
    sections: [
      {
        h: 'Start with how the family uses the garden',
        html: `<p>Before talking about roof types, we ask simple questions. Where do you sit in the evening? Where does the afternoon sun hit? Do the children play outside after school? Do you host large gatherings? The answers decide where the pergola should go and what kind of roof it needs.</p>
<p>A family that uses the terrace every evening often wants a ${L('/pergolas/louvered-pergolas/', 'louvered roof')} with lighting. A villa where the garden is mostly for weekend barbecues may be better served by a ${L('/pergolas/fixed-roof-pergolas/', 'solid roof')} over the grill and dining table.</p>`,
      },
      {
        h: 'Matching the architecture',
        html: `<p>Dubai communities have distinct styles: the clean modern lines of newer villas in Dubai Hills Estate or Tilal Al Ghaf, the Mediterranean and Arabian styles in Arabian Ranches and Jumeirah, the large plots of Emirates Hills. A pergola should follow the lines of the house. We match frame colours to the window frames, align beams with openings, and keep post positions clear of doors and views.</p>`,
      },
      {
        h: 'Community approvals',
        html: `<p>Most master communities in Dubai have rules about structures in gardens and on roofs, such as height, setbacks, colours and materials. Many require an application with drawings before work starts. We prepare the drawings and information the community normally asks for. The approval itself comes from your community or developer, so we plan the timeline around it. Our guide to ${L('/guides/pergola-approval-dubai-communities/', 'pergola approvals in Dubai communities')} explains the usual steps, and our community pages cover ${L('/areas/dubai-hills-estate-pergolas/', 'Dubai Hills Estate')}, ${L('/areas/arabian-ranches-pergolas/', 'Arabian Ranches')}, ${L('/areas/palm-jumeirah-pergolas/', 'Palm Jumeirah')}, ${L('/areas/emirates-hills-pergolas/', 'Emirates Hills')}, ${L('/areas/damac-hills-pergolas/', 'DAMAC Hills')} and ${L('/areas/jumeirah-park-pergolas/', 'Jumeirah Park')}.</p>`,
      },
      {
        h: 'Popular villa combinations',
        html: `<ul>
<li>A louvered pergola off the living room, with LED lighting and fans.</li>
<li>A ${L('/applications/poolside-pergolas/', 'poolside pergola')} for shaded loungers.</li>
<li>A ${L('/applications/car-parking-pergolas/', 'car parking pergola')} in the same colour as the rest of the outdoor structures.</li>
<li>A ${L('/glass-aluminium/glass-rooms/', 'glass room')} that becomes a garden lounge used year-round.</li>
</ul>`,
      },
    ],
    faqs: [
      { q: 'Where in Dubai do you install villa pergolas?', a: 'Across Dubai’s villa communities, including Palm Jumeirah, Dubai Hills Estate, Arabian Ranches, Emirates Hills, Jumeirah, Al Barsha, Tilal Al Ghaf, DAMAC Hills, Mudon and more. For projects in other emirates, send us details on WhatsApp.' },
      { q: 'Will the pergola match my villa?', a: 'We powder-coat frames in the RAL colour you choose and design the proportions and post positions around the house.' },
      { q: 'Do you help with community approval?', a: 'Yes. We prepare the drawings for your submission. Approval is granted by your community or developer.' },
    ],
    related: ['louvered-pergolas', 'poolside-pergolas', 'glass-rooms'],
    waMessage: 'Hello, I am looking for a pergola for my villa.',
  },
  {
    slug: 'garden-pergolas',
    category: 'applications',
    navLabel: 'Garden pergolas',
    h1: 'Garden pergolas in Dubai that make the garden usable',
    metaTitle: 'Garden Pergola Dubai | Aluminium Garden Pergolas',
    metaDescription:
      'Aluminium garden pergolas in Dubai: freestanding shade for seating, dining and play areas, designed around your landscaping, irrigation and lighting.',
    eyebrow: 'Where we build',
    lede:
      'A garden pergola gives the garden a destination: a shaded place to sit away from the house, framed by planting. In Dubai, it is often the difference between a garden you look at and one you use.',
    keyword: 'garden pergola dubai',
    illustration: { roof: 'slats', sides: 'open', scene: 'garden' },
    highlights: [
      { t: 'Freestanding', d: 'Stands on its own posts anywhere in the garden.' },
      { t: 'Landscape friendly', d: 'Planned around trees, planting and irrigation.' },
      { t: 'Light at night', d: 'Integrated LED makes it a garden feature after dark.' },
    ],
    sections: [
      {
        h: 'Placing a pergola in the garden',
        html: `<p>The position matters more than the roof. A pergola at the far end of a lawn gives you a view back to the house and a sense of retreat. One beside the house is easier to reach with drinks and food. We look at the sun path, the views, the neighbours’ windows and where people actually walk.</p>`,
      },
      {
        h: 'Foundations, irrigation and landscaping',
        html: `<p>A freestanding pergola needs solid footings. In a garden, that means checking for irrigation lines, cables and tree roots before we dig. If you are re-landscaping, bring us in early so the pergola footings and the cable for lighting go in before the turf and planting.</p>`,
      },
      {
        h: 'Which roof for a garden?',
        html: `<p>For a light, open feel, a ${L('/pergolas/fixed-roof-pergolas/', 'slatted roof')} pairs well with climbing plants. For a garden lounge used often, a ${L('/pergolas/louvered-pergolas/', 'louvered roof')} gives full shade on demand. Under a garden pergola with a solid roof, we can add downlights and fans.</p>`,
      },
      {
        h: 'Pergola or gazebo for the garden?',
        html: `<p>People often search for a garden gazebo when they want a freestanding shaded seating area away from the house. In aluminium, that is a freestanding pergola: four posts, a solid or louvered roof and, if you like, screens or glass on the sides. Unlike a traditional timber gazebo, it does not need re-staining and can carry lights, fans and gutters. If you want it closed on all sides and cooled, it becomes a small ${L('/glass-aluminium/glass-rooms/', 'glass room')}, sometimes called a glass gazebo.</p>`,
      },
    ],
    faqs: [
      { q: 'Can climbing plants grow on an aluminium pergola?', a: 'Yes, on slatted roofs and posts with suitable supports. Keep plants away from the moving parts of louvered roofs and from gutters.' },
      { q: 'Does a garden pergola need a concrete foundation?', a: 'It needs proper footings sized for the structure and wind loads. We confirm the foundation detail after the site visit.' },
      { q: 'Do you build garden gazebos?', a: 'We build freestanding aluminium pergolas that work as a garden gazebo, with a solid, louvered or glass roof and optional side screens or glass. For a fully enclosed, cooled space we build glass rooms.' },
    ],
    related: ['fixed-roof-pergolas', 'aluminium-pergolas', 'poolside-pergolas'],
    waMessage: 'Hello, I am looking for a garden pergola.',
  },
  {
    slug: 'rooftop-terrace-pergolas',
    category: 'applications',
    navLabel: 'Rooftop & terrace pergolas',
    h1: 'Rooftop and terrace pergolas in Dubai',
    metaTitle: 'Rooftop Pergola Dubai | Terrace & Penthouse Pergolas',
    metaDescription:
      'Rooftop and terrace pergolas for Dubai villas and penthouses, anchored to the slab and designed for wind at height, waterproofing and building rules.',
    eyebrow: 'Where we build',
    lede:
      'A roof terrace with a view is one of the best spaces in a Dubai home, and one of the hardest to use without shade. Building a pergola up there is a different job from building one in a garden.',
    keyword: 'rooftop pergola dubai',
    illustration: { roof: 'louvres', sides: 'half', scene: 'rooftop', lights: true },
    highlights: [
      { t: 'Wind at height', d: 'Structure and fixings sized for exposure on the roof.' },
      { t: 'Protects waterproofing', d: 'Fixing details agreed so the roof membrane stays sealed.' },
      { t: 'Building rules', d: 'Drawings for building management or community approval.' },
    ],
    sections: [
      {
        h: 'What changes on a roof',
        html: `<p>Wind is stronger at height and gusts come from more directions. Rooftop pergolas need fixings into the structural slab, not just the tiles, and the structure has to be checked for wind. Every fixing through a roof is also a possible leak, so we agree the fixing detail with you, and where relevant with your waterproofing contractor, before we drill. Our guide to ${L('/guides/rooftop-pergola-fixing-waterproofing/', 'fixing a rooftop pergola without leaks')} compares the options and lists what to check first.</p>`,
      },
      {
        h: 'Terraces and balconies',
        html: `<p>Terraces attached to a penthouse or an upper floor of a villa often have a wall to fix to on one side, which keeps the structure lighter. Balconies in towers are usually controlled by building management and may not allow structures at all, so check with them first.</p>`,
      },
      {
        h: 'Choosing the roof for a rooftop pergola',
        html: `<p>On an exposed roof, a ${L('/pergolas/louvered-pergolas/', 'louvered roof')} with a wind sensor is a good fit, because the blades can open in strong gusts. ${L('/glass-aluminium/sliding-glass-enclosures/', 'Glass side panels')} on the windward side make the space usable on breezy evenings. Plan lighting and power early, since running cables on a finished roof is harder.</p>`,
      },
    ],
    faqs: [
      { q: 'Can a pergola be installed on a rooftop?', a: 'Yes, where the structure and building rules allow. The pergola is anchored to the slab and checked for wind at height.' },
      { q: 'Will drilling into the roof cause leaks?', a: 'Any fixing through a roof must be properly sealed. We agree the fixing method before installation and seal each fixing point.' },
      { q: 'Can you install a pergola on an apartment balcony?', a: 'It depends on your building management’s rules. Many towers restrict balcony structures, so check with them first.' },
    ],
    related: ['louvered-pergolas', 'custom-pergolas', 'sliding-glass-enclosures'],
    waMessage: 'Hello, I am interested in a rooftop / terrace pergola.',
  },
  {
    slug: 'poolside-pergolas',
    category: 'applications',
    navLabel: 'Poolside pergolas',
    h1: 'Poolside pergolas and pool shade in Dubai',
    metaTitle: 'Poolside Pergola Dubai | Shade for Pool Decks',
    metaDescription:
      'Aluminium pergolas beside the pool in Dubai: shade for loungers and pool decks, finishes suited to splashes and humidity, and lighting for evenings.',
    eyebrow: 'Where we build',
    lede:
      'The pool is where a Dubai family spends many weekends, and the deck around it is often the hottest surface in the garden. A pergola beside the pool gives shade for loungers and a place to rest between swims.',
    keyword: 'poolside pergola dubai',
    illustration: { roof: 'slats', sides: 'open', scene: 'pool' },
    highlights: [
      { t: 'Shade by the water', d: 'Loungers and a seating area out of the midday sun.' },
      { t: 'Humidity aware', d: 'Aluminium with a durable powder coat, no timber to swell.' },
      { t: 'Evening light', d: 'LED lighting that turns the pool area into a night space.' },
    ],
    sections: [
      {
        h: 'Designing around the pool',
        html: `<p>A poolside pergola should shade the loungers without shading the water all day, because most people want the pool in sun for at least part of the day. Posts should stay clear of walking routes around the pool edge. And the pergola should be positioned so that rainwater from the roof does not drain into the pool.</p>`,
      },
      {
        h: 'Materials near water',
        html: `<p>Aluminium is a good choice near pools because it does not rot or swell. Splashes, humidity and pool chemicals can still affect finishes over time, so rinsing the frame with fresh water now and then keeps it looking its best. Any electrical fittings near a pool must be suitable for the location and installed by a qualified electrician.</p>`,
      },
      {
        h: 'Roof options by the pool',
        html: `<p>A ${L('/pergolas/fixed-roof-pergolas/', 'slatted roof')} gives filtered light that feels natural by the water. A ${L('/pergolas/louvered-pergolas/', 'louvered roof')} lets you choose between full shade at midday and open sky in the evening.</p>`,
      },
    ],
    faqs: [
      { q: 'Is aluminium suitable next to a swimming pool?', a: 'Yes. It does not rot or swell. Rinse the frame with fresh water from time to time to remove splashes and salts.' },
      { q: 'Can lighting be installed in a poolside pergola?', a: 'Yes, using fittings suitable for the location, connected by a qualified electrician.' },
    ],
    related: ['garden-pergolas', 'louvered-pergolas', 'villa-pergolas'],
    waMessage: 'Hello, I am interested in a poolside pergola.',
  },
  {
    slug: 'restaurant-hotel-pergolas',
    category: 'applications',
    navLabel: 'Restaurant & hotel pergolas',
    h1: 'Restaurant, café and hotel pergolas in Dubai',
    metaTitle: 'Restaurant Pergola Dubai | Commercial & Hotel Pergolas',
    metaDescription:
      'Commercial pergolas for Dubai restaurants, cafés, hotels and beach clubs: covered terraces that add usable seating for more of the year.',
    eyebrow: 'Where we build',
    lede:
      'For a restaurant, an outdoor terrace is seating capacity. A well-designed pergola lets you use those covers for more of the year and gives the terrace a look that matches the brand inside.',
    keyword: 'restaurant pergola dubai',
    illustration: { roof: 'louvres', sides: 'glass', scene: 'restaurant', lights: true },
    highlights: [
      { t: 'More usable covers', d: 'Shade, screens and glass that extend the terrace season.' },
      { t: 'Brand-matched', d: 'Frame colour, lighting and details that fit the interior.' },
      { t: 'Coordinated works', d: 'Planned around trading hours, landlords and fit-out teams.' },
    ],
    sections: [
      {
        h: 'Designing for covers, not just shade',
        html: `<p>A commercial terrace pergola has to suit table layouts, waiter routes and kitchen access. Posts are placed so they do not cut through tables. Lighting is planned for ambience and for service. Larger spans are common, which usually means a heavier frame and careful detailing of the gutters so water never lands on a guest.</p>`,
      },
      {
        h: 'Making the terrace work in summer',
        html: `<p>Terraces that trade through summer usually combine a ${L('/pergolas/louvered-pergolas/', 'louvered or solid roof')} with ${L('/glass-aluminium/sliding-glass-enclosures/', 'sliding glass sides')} and cooling. In the cooler months the glass slides back and the blades open, so the same space feels open-air.</p>`,
      },
      {
        h: 'Landlords, malls and approvals',
        html: `<p>Commercial terraces are often controlled by a landlord, a mall or a master developer, each with design guidelines and approval steps. We prepare drawings for their review and plan the installation around trading hours and site access rules.</p>`,
      },
      {
        h: 'Restaurant pergola projects',
        html: `<p>Our team’s pergola work includes a restaurant and café terrace project, Neem Lounge, with photos on our ${L('/projects/', 'projects page')} and on our main company website, ${L('https://ecopergola.ae/projects', 'ecopergola.ae')}.</p>`,
      },
    ],
    faqs: [
      { q: 'Can you install while the restaurant is open?', a: 'We plan installation around trading hours and access rules wherever possible. Some steps may need the terrace closed for a short period, which we agree in advance.' },
      { q: 'Do you work with fit-out contractors and landlords?', a: 'Yes. We prepare drawings for landlord or developer approval and coordinate with the fit-out team on power, lighting and finishes.' },
    ],
    related: ['sliding-glass-enclosures', 'motorized-pergolas', 'louvered-pergolas'],
    waMessage: 'Hello, I am interested in a pergola for a restaurant / hotel terrace.',
  },
  {
    slug: 'car-parking-pergolas',
    category: 'applications',
    navLabel: 'Car parking pergolas',
    h1: 'Car parking pergolas and car port shade in Dubai',
    metaTitle: 'Car Parking Pergola Dubai | Aluminium Car Port Shade',
    metaDescription:
      'Aluminium car parking pergolas for Dubai villas: solid-roof car ports designed to match the house, with drainage and optional lighting. Free site visit.',
    eyebrow: 'Where we build',
    lede:
      'A car parked in the Dubai sun becomes an oven. A car parking pergola keeps it shaded, and unlike a standard fabric car shade, it can be designed to look like part of the villa.',
    keyword: 'car parking pergola dubai',
    illustration: { roof: 'solid', sides: 'open', scene: 'carport' },
    highlights: [
      { t: 'Solid aluminium roof', d: 'Full shade and rain cover over the driveway.' },
      { t: 'Clear spans', d: 'Posts placed so doors open freely and cars turn easily.' },
      { t: 'Matches the villa', d: 'Same colour and lines as the house and other structures.' },
    ],
    sections: [
      {
        h: 'Car port pergola or fabric shade?',
        html: `<p>Tensile fabric car shades are common and economical. An aluminium car parking pergola costs more but tends to look more architectural, can be matched to the villa, and avoids fabric that fades or sags over time. Many villa owners choose aluminium when the car port is at the front of the house and part of the first impression.</p>`,
      },
      {
        h: 'Planning the layout',
        html: `<p>We measure the driveway, the turning space and the cars you have. Posts go where they will not catch a door or a bumper. Where the structure allows, longer spans keep the space open. The roof drains to gutters and down through the posts, away from the entrance.</p>`,
      },
      {
        h: 'Extras',
        html: `<p>Downlights in the soffit make the driveway safer at night. Where an EV charger is planned, tell us early so the cable route can be designed in. Read more about the roof itself on ${L('/pergolas/fixed-roof-pergolas/', 'fixed roof pergolas')}.</p>`,
      },
    ],
    faqs: [
      { q: 'How many cars can a car parking pergola cover?', a: 'It is sized to your driveway, whether one car or several. We design the spans and post positions around your parking layout.' },
      { q: 'Does a car parking pergola need approval?', a: 'Many communities require approval for front-of-house structures. We prepare the drawings for your submission.' },
    ],
    related: ['fixed-roof-pergolas', 'villa-pergolas', 'aluminium-pergolas'],
    waMessage: 'Hello, I am interested in a car parking pergola.',
  },
];

export const SERVICES: Service[] = [...BASE_SERVICES, ...AREAS];

export const byCategory = (c: Category) => SERVICES.filter((s) => s.category === c);
export const bySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
