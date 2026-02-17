import React from 'react'

const BaseInstructions = () => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-200">
      <h1 className="text-3xl font-semibold text-center text-blue-800 mb-6">
        Energy Consumption Calculator
      </h1>

      <p className="text-lg text-gray-700 leading-relaxed text-center mb-6">
        This calculator helps you estimate how much energy (kWh) you’ve used and how much your tariff energy invoice will be before submitting data to EVN.
      </p>

      {/* REQUIREMENTS SECTION */}
      <div className="bg-blue-50 border border-blue-300 rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">Before You Start:</h2>
        <ol className="list-decimal list-inside text-gray-700 space-y-2">
          <li>Get the last reading of your total kWh (from your last paid invoice).</li>
          <li>Get the current reading of your total kWh (from your energy meter).</li>
        </ol>
      </div>

      {/* DETAILS SECTION */}
      <div className="bg-green-50 border border-green-300 rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold text-green-700 mb-3">Important Notes:</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Readings ending with “80” are total kWh (sum of all tariffs).</li>
          <li>“81” corresponds to the <span className="font-semibold text-green-600">high tariff</span>.</li>
          <li>“82” corresponds to the <span className="font-semibold text-green-600">low tariff</span>.</li>
          <li>Please double-check your inputs to ensure accurate calculations.</li>
        </ul>
      </div>

      <p className="text-center text-xl font-medium text-gray-800 mt-8">
        Please choose which calculation you’d like to perform below.
      </p>
    </div>
  )
}

export default BaseInstructions

