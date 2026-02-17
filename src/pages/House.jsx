import React, { useState } from "react";
import { Link } from "react-router-dom";

const House = () => {
  const [oldE, setOldE] = useState("");
  const [oldCh, setOldCh] = useState("");
  const [newE, setNewE] = useState("");
  const [newCh, setNewCh] = useState("");

  const [results, setResults] = useState([]);
  const [resultsCh, setResultsCh] = useState(0);
  const [taxes, setTaxes] = useState(0);
  const [distributionPriceE, setDistributionPriceE] = useState(0);
  const [distributionPriceCh, setDistributionPriceCh] = useState(0);
  const [distributionPriceAll, setDistributionPriceAll] = useState(0);
  const [expensiveKwh, setExpensiveKwh] = useState(0);
  const [cheapKwh, setCheapKwh] = useState(0);

  const evnCotribution = 200;
  const publicLights = 184;

  const price_list = [
    { block: 1, max: 210, price: 4.4376 },
    { block: 2, max: 420, price: 5.5664 },
    { block: 3, max: 420, price: 7.4314 },
    { block: 4, max: Infinity, price: 18.3035 },
  ];

  const handleGenerateReport = () => {
    const oldEVal = Number(oldE);
    const newEVal = Number(newE);
    const total_kwh = newEVal - oldEVal;

    if (total_kwh <= 0) return alert("Please enter valid readings!");

    setExpensiveKwh(total_kwh);

    let remaining = total_kwh;
    const result = [];

    for (let i = 0; i < price_list.length; i++) {
      if (remaining <= 0) break;
      const block = price_list[i];
      const usedInBlock = Math.min(remaining, block.max);
      result.push({
        block: block.block,
        used_kwh: usedInBlock,
        price: block.price,
        cost: usedInBlock * block.price,
      });
      remaining -= usedInBlock;
    }

    setResults(result);

    const totalCost181 = result.reduce((acc, r) => acc + r.cost, 0);
    const totalCost182 = calculateCheapKwh();
    const totalDistribution = calculateDistributionEnergy();

    const subtotal =
      totalCost181 + totalCost182 + totalDistribution + evnCotribution;

    const totalTax = subtotal * 0.18;
    setTaxes(totalTax.toFixed(2));
  };

  const calculateCheapKwh = () => {
    const oldCheapVal = Number(oldCh);
    const newCheapVal = Number(newCh);
    const total_kwh_cheap = newCheapVal - oldCheapVal;
    setCheapKwh(total_kwh_cheap);
    const total_cost = total_kwh_cheap * 1.9765;
    setResultsCh(total_cost.toFixed(2));
    return total_cost;
  };

  const calculateDistributionEnergy = () => {
    const distributionPricePerKwh = 2.1418;
    const cheapKwh = Number(newCh) - Number(oldCh);
    const expensiveKwh = Number(newE) - Number(oldE);
    const cheapDistrib = cheapKwh * distributionPricePerKwh;
    const expensiveDistrib = expensiveKwh * distributionPricePerKwh;
    const totalDistrib = cheapDistrib + expensiveDistrib;
    setDistributionPriceCh(cheapDistrib.toFixed(2));
    setDistributionPriceE(expensiveDistrib.toFixed(2));
    setDistributionPriceAll(totalDistrib.toFixed(2));
    return totalDistrib;
  };

  const totalExpensiveCost = results.reduce((acc, r) => acc + r.cost, 0);

  const grandTotal =
    totalExpensiveCost +
    Number(resultsCh) +
    Number(distributionPriceAll) +
    evnCotribution +
    publicLights +
    Number(taxes);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-10 border border-gray-200">
        <Link
          to="/"
          className="px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-md"
        >
          Go Home
        </Link>
        <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">
          💡 House Energy Consumption Calculator
        </h2>

        {/* Input Fields */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Input label="Old Expensive (181)" value={oldE} onChange={setOldE} />
          <Input label="New Expensive (181)" value={newE} onChange={setNewE} />
          <Input label="Old Cheap (182)" value={oldCh} onChange={setOldCh} />
          <Input label="New Cheap (182)" value={newCh} onChange={setNewCh} />
        </div>

        <button
          onClick={handleGenerateReport}
          className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
        >
          Calculate Report
        </button>

        {results.length > 0 && (
          <>
            <div className="mt-12 border-t pt-8">
              <h3 className="text-2xl font-semibold text-center text-gray-800 mb-8">
                🧾 Detailed Energy Report
              </h3>

              {/* Results Section */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                <SummaryCard
                  label={`Expensive Tariff (181) — ${expensiveKwh.toFixed(
                    2
                  )} kWh`}
                  value={totalExpensiveCost.toFixed(2)}
                  color="red"
                />
                <SummaryCard
                  label={`Cheap Tariff (182) — ${cheapKwh.toFixed(2)} kWh`}
                  value={Number(resultsCh).toFixed(2)}
                  color="green"
                />
                <SummaryCard
                  label="Distribution and Transmission"
                  value={distributionPriceAll}
                  color="blue"
                />
                <SummaryCard
                  label="System Access Contribution"
                  value={evnCotribution.toFixed(2)}
                />
                <SummaryCard
                  label="Public Lighting Fee"
                  value={publicLights.toFixed(2)}
                />
                <SummaryCard label="Tax (VAT 18%)" value={taxes} />
                <SummaryCard
                  label="💰 Total Amount Due"
                  value={Math.round(grandTotal).toFixed(2)}
                  strong
                />
              </div>

              {/* ✅ Table e blloqeve të Tarifës së Shtrenjtë */}
              <div className="mt-10 p-6 bg-white border rounded-lg shadow-md">
                <h4 className="text-xl font-bold mb-4 text-gray-700 text-center">
                  🧾 Blloqet e Tarifës së Shtrenjtë (181) — Shpjegim i
                  Kilovatëve
                </h4>
                <table className="w-full table-auto border-collapse">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border px-4 py-2 text-left">Blloku</th>
                      <th className="border px-4 py-2 text-left">
                        Kilovatët e përdorur (kWh)
                      </th>
                      <th className="border px-4 py-2 text-left">
                        Çmimi për kWh (MKD)
                      </th>
                      <th className="border px-4 py-2 text-left">
                        Kosto (MKD)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r) => (
                      <tr key={r.block} className="hover:bg-gray-100">
                        <td className="border px-4 py-2 font-medium">
                          {r.block}
                        </td>
                        <td className="border px-4 py-2">
                          {r.used_kwh.toFixed(2)}
                        </td>
                        <td className="border px-4 py-2">
                          {r.price.toFixed(4)}
                        </td>
                        <td className="border px-4 py-2">
                          {r.cost.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded mt-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    ⚠️ Vërejtje
                  </h4>
                  <ul className="list-disc pl-5 text-yellow-800">
                    <li>
                      Përdorimi mbi bllokun e parë tarifohen më shtrenjtë sipas
                      EVN.
                    </li>
                    <li>
                      Shmangni gabimet kur vendosni vlerat në kalkulator për të
                      marrë rezultat të saktë.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Input = ({ label, value, onChange }) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      {label}
    </label>
    <input
      type="number"
      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Enter kWh value..."
    />
  </div>
);

const SummaryCard = ({ label, value, strong, color }) => {
  const bgColor =
    color === "red"
      ? "bg-red-100 border-red-300"
      : color === "green"
      ? "bg-green-100 border-green-300"
      : color === "blue"
      ? "bg-blue-100 border-blue-300"
      : "bg-gray-100 border-gray-300";

  return (
    <div
      className={`rounded-xl p-6 border shadow-sm hover:shadow-md transition-all ${bgColor}`}
    >
      <p className="text-sm font-medium text-gray-700 mb-2 text-center">
        {label}
      </p>
      <p
        className={`text-2xl font-extrabold text-center ${
          strong ? "text-blue-900" : "text-gray-900"
        }`}
      >
        {Number(value).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}{" "}
        <span className="text-sm font-medium text-gray-600">MKD</span>
      </p>
    </div>
  );
};

export default House;
