import React from "react";

function ReferPage() {
  return (
    <>
          <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Refer a Friend</h1>
      <p className="text-gray-600 mb-8">Share Capitalmind Premium with your friends and earn rewards</p>
      
      <div className="bg-white border border-gray-200 rounded-lg p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Referral Code</h3>
        <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 mb-6">
          <code className="text-lg font-mono text-teal-600">CMPREM2024XYZ</code>
        </div>
        <button className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-colors">
          Copy Referral Link
        </button>
      </div>
    </div>
    </>
  );
}

export default ReferPage;
