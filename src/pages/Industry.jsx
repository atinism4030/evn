import React, { useState } from "react";
import { Link } from "react-router-dom";

const Industry = () => {
  // Variablat e inputeve
  const [oldE, setOldE] = useState("");
  const [oldCh, setOldCh] = useState("");
  const [newE, setNewE] = useState("");
  const [newCh, setNewCh] = useState("");

  // Rezultatet e llogaritjeve
  const [results, setResults] = useState([]);
  const [resultsCh, setResultsCh] = useState(0);
  const [taxes, setTaxes] = useState(0);
  const [distributionPriceE, setDistributionPriceE] = useState(0);
  const [distributionPriceCh, setDistributionPriceCh] = useState(0);
  const [distributionPriceAll, setDistributionPriceAll] = useState(0);

  // Kontributet fikse
  const evnCotribution = 200;
  const publicLights = 368;

  const handleGenerateReport = () => {
    calculateEKwh();
    calculateCheapKwh();
    calculateDistributionEnergy();
    CalculateTax();
  };

  const CalculateTax = () => {
    const subtotal =
      calculateEKwh() +
      calculateCheapKwh() +
      calculateDistributionEnergy() +
      evnCotribution;
    const totalTax = subtotal * 0.18;
    setTaxes(totalTax.toFixed(2));
  };

  const calculateEKwh = () => {
    const totalEkwh = Number(newE) - Number(oldE);
    const totalEPrice = totalEkwh * 17.9910 ;
    setResults(totalEPrice.toFixed(2));
    return totalEPrice;
  };

  const calculateCheapKwh = () => {
    const total_kwh_cheap = Number(newCh) - Number(oldCh);
    const total_cost = total_kwh_cheap * 17.9910 ;
    setResultsCh(total_cost.toFixed(2));
    return total_cost;
  };

  const calculateDistributionEnergy = () => {
    const distributionPricePerKwh = 2.0339;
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

  const grandTotal =
    Number(results) +
    Number(resultsCh) +
    Number(distributionPriceAll) +
    evnCotribution +
    publicLights +
    Number(taxes);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-10 border border-gray-200">
        <Link
          to="/"
          className="px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-md"
        >
          Go Home
        </Link>
        <h2 className="text-4xl font-bold text-center text-green-700 mb-8">
          ⚡ Industrial Electricity Usage Calculator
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
          className="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all shadow-md hover:shadow-lg"
        >
          Calculate Report
        </button>

        {Number(results) > 0 && (
          <>
            {/* Summary Cards */}
            <div className="mt-12 border-t pt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              <SummaryCard
                label={`Expensive Tariff (181) — ${(
                  Number(newE) - Number(oldE)
                ).toFixed(2)} kWh`}
                value={results}
                color="red"
              />
              <SummaryCard
                label={`Cheap Tariff (182) — ${(
                  Number(newCh) - Number(oldCh)
                ).toFixed(2)} kWh`}
                value={resultsCh}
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

            {/* Konsumi Table — Tarifë e Lirë (182) */}
            {Number(resultsCh) > 0 && (
              <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg shadow-inner">
                <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded mt-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    ⚠️ Vërejtje
                  </h4>
                  <p className="text-yellow-800 text-sm">
                    Kjo tarifë nuk ka blloqe dhe aplikohet si çmim i fiksuar për
                    të gjitha kilovatët e përdorur në zonat industriale.
                  </p>
                </div>
              </div>
            )}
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
      className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const SummaryCard = ({ label, value, strong, color }) => {
  let bgColor = "bg-gray-100 border-gray-300";
  if (color === "red") bgColor = "bg-red-100 border-red-300";
  if (color === "green") bgColor = "bg-green-100 border-green-300";
  if (color === "blue") bgColor = "bg-blue-100 border-blue-300";
  if (strong) bgColor = "bg-green-200 border-green-400";

  return (
    <div
      className={`rounded-xl p-6 border shadow-sm hover:shadow-md transition-all ${bgColor}`}
    >
      <p className="text-sm font-medium text-gray-700 mb-2 text-center">
        {label}
      </p>
      <p className={`text-2xl font-extrabold text-center`}>
        {Number(value).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}{" "}
        <span className="text-sm font-medium text-gray-600">MKD</span>
      </p>
    </div>
  );
};

export default Industry;
