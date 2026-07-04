"use client";

const revenue = [
  45,
  60,
  35,
  80,
  55,
  100,
  90,
  110,
  70,
  120,
  95,
  140,
];

export default function EarningsChart() {
  return (
    <div className="bg-white rounded-2xl border p-6 shadow-sm">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-xl font-bold">
            Monthly Revenue
          </h2>

          <p className="text-gray-500 mt-1">
            Last 12 Months
          </p>

        </div>

        <h3 className="text-3xl font-bold text-green-600">

          $24,820

        </h3>

      </div>

      <div className="flex items-end gap-3 h-72">

        {revenue.map((item, index) => (

          <div
            key={index}
            className="flex-1 bg-green-500 hover:bg-green-600 rounded-t-xl transition"
            style={{
              height: `${item}%`,
            }}
          />

        ))}

      </div>

    </div>
  );
}