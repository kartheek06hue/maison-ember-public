export const categories = ['Starters', 'Main courses', 'Desserts', 'Beverages'] as const;
export type Category = (typeof categories)[number];

type Allergen = 'Milk' | 'Gluten' | 'Tree nuts' | 'Fish' | 'Egg' | 'Crustaceans' | 'Soy';

export type Dish = {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: number;
  vegetarian: boolean;
  allergens: readonly Allergen[];
};

export const menu: readonly Dish[] = [
  { id: 'corn', category: 'Starters', name: 'Ember-roasted corn', description: 'Silky corn velouté, burnt chilli oil and a bright squeeze of lime.', price: 640, vegetarian: true, allergens: ['Milk'] },
  { id: 'burrata', category: 'Starters', name: 'Burrata & green tomato', description: 'Tart green tomato, curry leaf oil and pistachio for crunch.', price: 790, vegetarian: true, allergens: ['Milk', 'Tree nuts'] },
  { id: 'prawns', category: 'Starters', name: 'Coal-grilled prawns', description: 'Sweet prawns lacquered with tamarind brown butter and black garlic.', price: 980, vegetarian: false, allergens: ['Crustaceans', 'Milk'] },
  { id: 'seabass', category: 'Main courses', name: 'Saffron beurre blanc seabass', description: 'Crisp-skinned seabass, roasted fennel and a silky saffron beurre blanc.', price: 1680, vegetarian: false, allergens: ['Fish', 'Milk'] },
  { id: 'duck', category: 'Main courses', name: 'Black pepper duck', description: 'Pan-roasted duck breast, celeriac purée and a cracked Tellicherry pepper jus.', price: 1890, vegetarian: false, allergens: ['Milk'] },
  { id: 'risotto', category: 'Main courses', name: 'Woodland mushroom risotto', description: 'Wild mushrooms, aged vegetarian cheese and a whisper of smoked ghee.', price: 1190, vegetarian: true, allergens: ['Milk'] },
  { id: 'chocolate', category: 'Desserts', name: 'Dark chocolate & cardamom', description: 'Dark chocolate crémeux, cool cardamom ice cream and a cocoa nib tuile.', price: 620, vegetarian: true, allergens: ['Milk', 'Gluten', 'Soy'] },
  { id: 'pear', category: 'Desserts', name: 'Vanilla-poached pear', description: 'Pear poached with vanilla, almond crumble and cultured cream.', price: 560, vegetarian: true, allergens: ['Milk', 'Gluten', 'Tree nuts'] },
  { id: 'kokum', category: 'Beverages', name: 'Kokum at dusk', description: 'A zero-proof aperitif with kokum, tamarind and a curl of burnt orange.', price: 440, vegetarian: true, allergens: [] },
  { id: 'tonic', category: 'Beverages', name: 'Garden tonic', description: 'Cucumber, basil and grapefruit tonic. Bright, dry and zero-proof.', price: 390, vegetarian: true, allergens: [] },
  { id: 'tea', category: 'Beverages', name: 'Assam black tea', description: 'A full-bodied single-origin black tea served loose-leaf.', price: 310, vegetarian: true, allergens: [] },
];

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

export function priceInINR(price: number) {
  return rupees.format(price);
}
