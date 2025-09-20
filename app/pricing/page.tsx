'use client'
import { useState } from "react";

export default function Pricing() {
  const [billing, setBilling] = useState("month"); // month | year

  const PRICES = [
    {
      type: "Basic",
      description:
        "Includes basic usage of our platform. Recommended for new and aspiring photographers.",
      monthPrice: 19,
      yearPrice: 190,
    },
    {
      type: "Pro",
      description:
        "More advanced features available. Recommended for photography veterans and professionals.",
      monthPrice: 39,
      yearPrice: 390,
      featured: true,
    },
    {
      type: "Business",
      description:
        "Additional features available such as more detailed metrics. Recommended for business owners.",
      monthPrice: 99,
      yearPrice: 990,
    },
  ];
    const FEATURES = [
    { name: "Unlimited Projects", basic: true, pro: true, business: true },
    { name: "Advanced Analytics", basic: false, pro: true, business: true },
    { name: "Team Collaboration", basic: false, pro: true, business: true },
    { name: "Priority Support", basic: false, pro: false, business: true },
    { name: "Custom Reports", basic: false, pro: false, business: true },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center tracking-[0.05em] py-12">
      {/* Toggle Switch */}
      <div className="flex items-center space-x-4 mb-12">
        <span
          className={`text-sm font-medium ${
            billing === "month" ? "" : "text-gray-400"
          }`}
        >
          Monthly
        </span>
        <button
          onClick={() => setBilling(billing === "month" ? "year" : "month")}
          className="relative inline-flex h-6 w-12 items-center rounded-full bg-gray-600"
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
              billing === "year" ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
        <span
          className={`text-sm font-medium ${
            billing === "year" ? "" : "text-gray-400"
          }`}
        >
          Yearly
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full max-w-6xl px-6">
        {PRICES.map((plan, index) => (
          <div
            key={index}
            className={`p-8 text-center shadow-lg transform transition flex flex-col justify-between ${
              plan.featured
                ? "bg-black text-white scale-105 min-h-[500px] border-t-4 border-gradient-to-r from-pink-500 to-purple-500"
                : "bg-gray-100 text-black min-h-[450px]"
            }`}
          >
            <div>
              <h2 className="text-xl font-semibold mb-4">{plan.type}</h2>
              <p className="text-sm mb-6">{plan.description}</p>
              <p className="text-3xl font-bold mb-2">
                ${billing === "month" ? plan.monthPrice : plan.yearPrice}.00
              </p>
              <p className="text-sm mb-6">
                per {billing === "month" ? "month" : "year"}
              </p>
            </div>
            <button
              className={`px-6 py-2 w-full rounded-sm font-semibold tracking-widest mt-4 ${
                plan.featured
                  ? "bg-white text-black hover:bg-gray-200"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              PICK PLAN
            </button>
          </div>
        ))}
      </div>

      <h3 className="text-4xl mt-16 mb-8 tracking-[0.05em]">Compare</h3>

       <div className="w-full max-w-5xl px-6 my-16 ">
        <table className="w-full text-left border-collapse overflow-hidden rounded-lg">
          <thead>
            <tr className="">
              <th className="p-4">Features</th>
              <th className="p-4 text-center">Basic</th>
              <th className="p-4 text-center">Pro</th>
              <th className="p-4 text-center">Business</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {FEATURES.map((feature, index) => (
              <tr key={index} className="border-t">
                <td className="p-4 font-medium">{feature.name}</td>
                <td className="p-4 text-center">
                  {feature.basic ? "✔️" : "—"}
                </td>
                <td className="p-4 text-center">
                  {feature.pro ? "✔️" : "—"}
                </td>
                <td className="p-4 text-center">
                  {feature.business ? "✔️" : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
