import React from 'react'

function SlackArchivesPage() {
  return (
        <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Slack Archives</h1>
      <p className="text-gray-600 mb-8">Browse past discussions from our community</p>
      
      <div className="space-y-4">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Market Discussion - Oct 2024</h3>
          <p className="text-sm text-gray-600">Latest conversations about market trends and opportunities</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Portfolio Reviews - Sep 2024</h3>
          <p className="text-sm text-gray-600">Member portfolio discussions and feedback</p>
        </div>
      </div>
    </div>
  )
}

export default SlackArchivesPage