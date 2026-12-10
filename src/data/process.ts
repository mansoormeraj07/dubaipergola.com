export const PROCESS = [
  { n: '01', t: 'Conversation', d: 'Send photos and rough sizes on WhatsApp, or call. We talk through how you want to use the space and give a first budget range where we can.' },
  { n: '02', t: 'Free site visit', d: 'We measure, check the wall, slab or paving for fixing points, look at drainage and power, and note any community rules.' },
  { n: '03', t: 'Drawings and quotation', d: 'You receive a layout and an itemised quotation: roof type, finishes, controls and extras, so you can see exactly what you are paying for.' },
  { n: '04', t: 'Approvals', d: 'Where your community or building requires it, we prepare the drawings for submission. Fabrication starts once approvals are in place.' },
  { n: '05', t: 'Fabrication', d: 'Profiles are cut, assembled and powder-coated in your chosen colour at the workshop in Al Quoz.' },
  { n: '06', t: 'Installation and handover', d: 'Our own crew installs, seals and tests the pergola, then walks you through operation and care.' },
];

export const ROOF_COMPARE = {
  cols: ['Slatted', 'Solid', 'Glass', 'Louvered'],
  rows: [
    { k: 'Shade', v: ['Filtered', 'Full', 'Partial (solar-control glass)', 'You choose'] },
    { k: 'Rain cover', v: ['No', 'Yes', 'Yes', 'Yes, when closed'] },
    { k: 'Daylight below', v: ['Good', 'Low', 'High', 'You choose'] },
    { k: 'Airflow', v: ['Good', 'Limited', 'Limited', 'Adjustable'] },
    { k: 'Upkeep', v: ['Very low', 'Very low', 'Glass cleaning', 'Low; service if motorized'] },
    { k: 'Relative cost', v: ['$', '$$', '$$$', '$$$$'] },
    { k: 'Best for', v: ['Gardens, walkways', 'Dining, car parking', 'In front of living rooms', 'Everyday outdoor living'] },
  ],
  links: ['/pergolas/fixed-roof-pergolas/', '/pergolas/fixed-roof-pergolas/', '/pergolas/glass-roof-pergolas/', '/pergolas/louvered-pergolas/'],
};

export const RAL = [
  { code: 'RAL 7016', name: 'Anthracite grey', hex: '#383e42' },
  { code: 'RAL 9005', name: 'Jet black', hex: '#141414' },
  { code: 'RAL 9016', name: 'Traffic white', hex: '#eef0ec' },
  { code: 'RAL 1019', name: 'Grey beige', hex: '#a08f7d' },
  { code: 'RAL 8019', name: 'Grey brown', hex: '#403a3a' },
  { code: 'Bronze tone', name: 'Bronze (custom)', hex: '#6b4f36' },
];
