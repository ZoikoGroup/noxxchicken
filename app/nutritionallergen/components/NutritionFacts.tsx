import React from 'react';

interface NutritionItem {
  id: string;
  name: string;
  description: string;
  calories: number;
  fat: string;
  protein: string;
  sodium: string;
  sugar: string;
  allergens: string[];
}

const NUTRITION_DATA: NutritionItem[] = [
  {
    id: '1',
    name: 'Jerk Chicken (2 pieces)',
    description: 'Our signature Caribbean-spiced chicken',
    calories: 420,
    fat: '24g',
    protein: '35g',
    sodium: '890mg',
    sugar: '2g',
    allergens: ['Soy'],
  },
  {
    id: '2',
    name: 'Spicy Wings (6 pieces)',
    description: 'Crispy wings with scotch bonnet sauce',
    calories: 380,
    fat: '28g',
    protein: '32g',
    sodium: '1120mg',
    sugar: '4g',
    allergens: ['Gluten', 'Soy'],
  },
  {
    id: '3',
    name: 'Rice & Peas',
    description: 'Traditional Caribbean coconut rice',
    calories: 280,
    fat: '8g',
    protein: '6g',
    sodium: '480mg',
    sugar: '3g',
    allergens: [],
  },
  {
    id: '4',
    name: 'Plantain (Sweet)',
    description: 'Fried sweet plantain slices',
    calories: 180,
    fat: '6g',
    protein: '2g',
    sodium: '5mg',
    sugar: '15g',
    allergens: [],
  },
  {
    id: '5',
    name: 'Tropical Punch',
    description: 'House-made fruit blend drink',
    calories: 120,
    fat: '0g',
    protein: '0g',
    sodium: '15mg',
    sugar: '28g',
    allergens: [],
  },
];

export default function NutritionTable() {
  return (
    <div className="w-full min-h-[539px] bg-orange-50 p-4 md:p-8 font-sans">
      <div className="max-w-[1360px] mx-auto space-y-6">
        
        {/* Header Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold text-red-600 leading-tight">
            Nutrition Facts
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            {/* Standard Dropdown */}
            <div className="bg-white rounded-md border border-neutral-200 px-4 py-2 text-sm text-black shadow-sm flex items-center gap-2">
              <span>🇺🇸</span>
              <span>US (FDA Standards)</span>
            </div>

            {/* Action Button */}
            <button 
              type="button" 
              className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-medium px-4 py-2 rounded-md shadow-sm"
            >
              Download PDF Guide
            </button>
          </div>
        </div>

        {/* Nutrition Table Container */}
        <div className="bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-neutral-200 text-zinc-800 text-sm font-semibold">
                <th className="py-3 px-4 w-1/4">Menu Item</th>
                <th className="py-3 px-4">Calories</th>
                <th className="py-3 px-4">Fat (g)</th>
                <th className="py-3 px-4">Protein (g)</th>
                <th className="py-3 px-4">Sodium (mg)</th>
                <th className="py-3 px-4">Sugar (g)</th>
                <th className="py-3 px-4">Allergens</th>
                <th className="py-3 px-4 text-center">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {NUTRITION_DATA.map((item) => (
                <tr key={item.id} className="hover:bg-orange-50/30 transition-colors">
                  {/* Menu Item & Description */}
                  <td className="py-3.5 px-4 align-middle">
                    <div className="text-zinc-800 text-sm font-semibold">
                      {item.name}
                    </div>
                    <div className="text-stone-500 text-xs font-normal">
                      {item.description}
                    </div>
                  </td>

                  {/* Calories */}
                  <td className="py-3.5 px-4 align-middle text-red-600 text-sm font-semibold">
                    {item.calories}
                  </td>

                  {/* Fat */}
                  <td className="py-3.5 px-4 align-middle text-zinc-800 text-sm font-normal">
                    {item.fat}
                  </td>

                  {/* Protein */}
                  <td className="py-3.5 px-4 align-middle text-zinc-800 text-sm font-normal">
                    {item.protein}
                  </td>

                  {/* Sodium */}
                  <td className="py-3.5 px-4 align-middle text-zinc-800 text-sm font-normal">
                    {item.sodium}
                  </td>

                  {/* Sugar */}
                  <td className="py-3.5 px-4 align-middle text-zinc-800 text-sm font-normal">
                    {item.sugar}
                  </td>

                  {/* Allergens */}
                  <td className="py-3.5 px-4 align-middle">
                    {item.allergens.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {item.allergens.map((allergen) => (
                          <span
                            key={allergen}
                            className="bg-amber-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                          >
                            {allergen}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-green-600 text-xs font-medium">
                        None
                      </span>
                    )}
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 align-middle text-center">
                    <button
                      type="button"
                      className="bg-red-600 hover:bg-red-700 transition-colors text-white text-xs font-medium px-3 py-1.5 rounded-sm"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}