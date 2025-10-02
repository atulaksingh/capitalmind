import React from 'react'

function AccountPage() {
  return (
       <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Account Settings</h1>
      
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2" placeholder="your@email.com" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription Details</h3>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Plan</span>
            <span className="font-semibold text-gray-900">Premium Annual</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Valid Until</span>
            <span className="font-semibold text-gray-900">Apr 19, 2025</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountPage