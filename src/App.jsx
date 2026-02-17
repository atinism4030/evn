import React from 'react'
import { Link } from 'react-router-dom'
import houseLogo from './assets/home.png'
import industryLogo from './assets/production.png'
import evnLogo from './assets/evnLogo.png'
import BaseInstructions from './components/BaseInstructions'

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-100 to-gray-200 flex flex-col items-center p-6">
      
      {/* EVN LOGO */}
      <div className="flex justify-center mt-4">
        <img 
          src={evnLogo} 
          alt="EVN Logo" 
          className="w-48 md:w-60 drop-shadow-md hover:scale-105 transition-transform duration-300" 
        />
      </div>

      {/* INSTRUCTIONS */}
      <div className="max-w-5xl w-full mt-8">
        <BaseInstructions />
      </div>

      {/* CHOICE CARDS */}
      <div className="flex flex-col md:flex-row items-center justify-center mt-12 gap-10">
        
        {/* HOUSE ENERGY */}
        <Link to="/house">
          <div className="group bg-white border border-gray-300 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-10 w-80 cursor-pointer hover:-translate-y-1">
            <div className="flex justify-center mb-5">
              <img 
                src={houseLogo} 
                alt="House Energy" 
                className="w-24 h-24 group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            <h2 className="text-2xl font-semibold text-center text-blue-800 group-hover:text-blue-600 transition-colors">
              House Energy
            </h2>
          </div>
        </Link>

        {/* INDUSTRIAL ENERGY */}
        <Link to="/industry">
          <div className="group bg-white border border-gray-300 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-10 w-80 cursor-pointer hover:-translate-y-1">
            <div className="flex justify-center mb-5">
              <img 
                src={industryLogo} 
                alt="Industrial Energy" 
                className="w-24 h-24 group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            <h2 className="text-2xl font-semibold text-center text-blue-800 group-hover:text-blue-600 transition-colors">
              Industrial Energy
            </h2>
          </div>
        </Link>
      </div>

      {/* FOOTER NOTE */}
      <p className="mt-12 text-gray-600 text-sm text-center">
        © {new Date().getFullYear()} EVN Energy Calculator — Created with ❤️ for Smart Energy Insights
      </p>
    </div>
  )
}

export default App
