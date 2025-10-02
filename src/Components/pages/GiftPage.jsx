import React from 'react'

function GiftPage() {
  return (
      <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Gift a Subscription</h1>
      <p className="text-gray-600 mb-8">Give the gift of financial knowledge to someone special</p>
      
      <div className="bg-white border border-gray-200 rounded-lg p-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Email</label>
            <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2" placeholder="friend@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Gift Message</label>
            <textarea className="w-full border border-gray-300 rounded-lg px-4 py-2" rows="4" placeholder="Enter your message..."></textarea>
          </div>
          <button className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-colors">
            Send Gift
          </button>
        </div>
      </div>
    </div>
  )
}

export default GiftPage