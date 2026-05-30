// useState data ko store karta hai jo change ho sakta hai
// useEffect kisi kaam ko automatically chalata hai




//                                                 -------------- Fruit Calories -----------------
import React, { useState } from "react";

const List = () => {
  const [range, setRange] = useState(0);

  const fruits = [
    { id: 1, name: "Apple", calories: 50 },
    { id: 2, name: "Orange", calories: 30 },
    { id: 3, name: "Banana", calories: 130 },
    { id: 4, name: "Mango", calories: 120 },
  ];

  const filteredFruits = fruits.filter(
    (fruit) => fruit.calories > range
  );

  return (
    <div className="min-h-screen bg-gradient-to-r px-5 from-green-100 to-emerald-200 flex items-center justify-center">
      <div className="bg-white w-[350px] rounded-2xl shadow-xl p-6">
        
        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-emerald-600 mb-4">
          🍎 Fruit Calories Filter
        </h2>

        {/* Range Slider */}
        <div className="mb-4">
          <input
            type="range"
            min="0"
            max="200"
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="w-full accent-emerald-500"
          />
          <p className="text-center mt-2 text-gray-600 font-medium">
            Selected Calories: <span className="text-emerald-600">{range}</span>
          </p>
        </div>

        {/* Fruit List */}
        <ul className="space-y-2">
          {filteredFruits.length > 0 ? (
            filteredFruits.map((fruit) => (
              <li
                key={fruit.id}
                className="flex justify-between items-center bg-emerald-50 px-4 py-2 rounded-lg shadow-sm hover:bg-emerald-100 transition"
              >
                <span className="font-semibold text-gray-700">
                  {fruit.name}
                </span>
                <span className="text-sm text-emerald-600 font-medium">
                  {fruit.calories} cal
                </span>
              </li>
            ))
          ) : (
            <p className="text-center text-gray-500">
              No fruits found 🍃
            </p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default List;



