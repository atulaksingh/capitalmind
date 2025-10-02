import { TestTube } from 'lucide-react'
import React from 'react'

function ExperimentalsPage() {
  return (
      <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Experimentals</h1>
      <p className="text-gray-600 mb-8">Explore our experimental strategies and research projects</p>
      
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <TestTube size={48} className="mx-auto text-teal-500 mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Coming Soon</h3>
        <p className="text-gray-600">We're working on exciting experimental portfolios and strategies</p>
      </div>
    </div>
  )
}

export default ExperimentalsPage




