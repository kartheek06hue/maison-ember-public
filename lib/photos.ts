export const photos = {
  hero: { file: 'dining-room', alt: 'Amber light across linen tables and walnut chairs in a dining room with tall arches', width: 1536, height: 1024 },
  corn: { file: 'ember-corn', alt: 'Roasted corn and velouté with red chilli oil on a dark ceramic plate', width: 620, height: 600 },
  seabass: { file: 'saffron-seabass', alt: 'Seared fish with fennel and golden saffron sauce', width: 620, height: 600 },
  chocolate: { file: 'chocolate', alt: 'Dark chocolate dessert with a scoop of cardamom ice cream', width: 620, height: 600 },
  drink: { file: 'kokum', alt: 'Amber kokum aperitif in a stemmed glass with curled orange peel', width: 620, height: 600 },
  corner: { file: 'table-for-two', alt: 'Table set for two beside a low lamp and walnut panelling', width: 620, height: 600 },
  kitchen: { file: 'finishing-touches', alt: 'A cook uses tweezers to place herbs on a dish', width: 620, height: 600 },
  fire: { file: 'embers', alt: 'Orange flames flicker above glowing coals in an iron grill', width: 620, height: 600 },
  service: { file: 'candlelight', alt: 'Candlelight catches the stems of glasses at an intimate dinner table', width: 620, height: 600 },
} as const;

export type PhotoAsset = (typeof photos)[keyof typeof photos];
