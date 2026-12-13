'use client';

import { Leaf } from 'lucide-react';
import { useState } from 'react';
import { categories, priceInINR, type Category, type Dish } from '@/lib/menu';

type Filter = 'All items' | Category;
const filters: readonly Filter[] = ['All items', ...categories];

export function MenuBrowser({ dishes }: { dishes: readonly Dish[] }) {
  const [filter, setFilter] = useState<Filter>('All items');
  const groups = (filter === 'All items' ? categories : [filter]).map((category) => ({
    category,
    items: dishes.filter((dish) => dish.category === category),
  })).filter(({ items }) => items.length > 0);
  const count = groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <div className="menu-browser">
      <div className="menu-toolbar">
        <div className="menu-filters" role="group" aria-label="Menu categories">
          {filters.map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <p className="menu-legend"><Leaf size={16} aria-hidden /> Vegetarian <span aria-hidden>·</span> Prices in INR</p>
      </div>
      <p role="status" className="sr-only">{count} {count === 1 ? 'item' : 'items'} shown</p>
      {groups.length === 0 && <p className="empty-state">There are no dishes in this category right now. Choose another category to explore the menu.</p>}
      <div className="menu-groups">
        {groups.map(({ category, items }) => (
          <section className="menu-group" key={category} aria-label={category}>
            <h2>{category}</h2>
            <ul>
              {items.map((dish) => (
                <li className="menu-dish" key={dish.id}>
                  <div className="menu-dish-heading">
                    <h3>{dish.name}{dish.vegetarian && <><Leaf className="diet-icon" size={16} aria-hidden /><span className="sr-only"> (vegetarian)</span></>}</h3>
                    <span>{priceInINR(dish.price)}</span>
                  </div>
                  <p>{dish.description}</p>
                  {dish.allergens.length > 0 && <p className="allergens">Contains {dish.allergens.map((allergen) => allergen.toLowerCase()).join(', ')}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="menu-note">Ingredient notes reflect this fictional menu. In a real dining setting, confirm allergens and cross-contact with the restaurant.</p>
    </div>
  );
}
