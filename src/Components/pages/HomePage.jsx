import React from 'react';
import { ExternalLink } from 'lucide-react';

const posts = [
  {
    date: 'Apr 18, 2024',
    title: 'CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund',
    excerpt: 'We are increasing the duration...'
  },
  {
    date: 'Apr 05, 2024',
    title: 'Craftsman Automation: Poised for Growth',
    excerpt: 'Unlock this post by trial...'
  },
  {
    date: 'Apr 18, 2024',
    title: 'CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund',
    excerpt: 'We are increasing the duration...'
  },
  {
    date: 'Apr 05, 2024',
    title: 'Craftsman Automation: Poised for Growth',
    excerpt: 'Unlock this post by trial...'
  },
];

const HomePage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Home</h1>

      <div className="grid grid-cols-3 gap-4 mb-12">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900">Get started</h3>
            <ExternalLink size={16} className="text-gray-400" />
          </div>
          <p className="text-sm text-gray-600">
            Read our getting started guide.
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900">Get started</h3>
            <ExternalLink size={16} className="text-gray-400" />
          </div>
          <p className="text-sm text-gray-600">
            Read our getting started guide.
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900">Get started</h3>
            <ExternalLink size={16} className="text-gray-400" />
          </div>
          <p className="text-sm text-gray-600">
            Read our getting started guide.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Posts</h2>
      <div className="grid grid-cols-2 gap-6">
        {posts.map((post, index) => (
          <div key={index} className="bg-white border rounded-lg p-6">
            <div className="text-xs text-gray-500 mb-2">{post.date}</div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">{post.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{post.excerpt}</p>
            <button className="text-sm text-teal-600 font-semibold hover:text-teal-700">
              Read full post
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
