/** /the-club chapter index (in-page anchors). Sheet 01 is the opening, 08 the close, 09 the footer. */
export const TOTAL = 9;

export const chapters = [
  { id: 'story', no: '02', label: 'The story', note: 'What is under one roof' },
  { id: 'spaces', no: '03', label: 'The spaces', note: 'Gym floor, studios, yard, Recovery Zone' },
  { id: 'fuel', no: '04', label: 'Fuel', note: 'Coffee shop and FitChef meals' },
  { id: 'car-wash', no: '05', label: 'Car wash', note: 'While you train, with the full price list' },
  { id: 'merch', no: '06', label: 'Merch', note: 'Caps and tees' },
  { id: 'community', no: '07', label: 'Community', note: 'Events, challenges, the people' },
] as const;
