'use client'

import { API } from '@/data/apis'

interface APICardProps {
  api: API
  featured?: boolean
}

export function APICard({ api, featured = false }: APICardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden ${
      featured ? 'ring-2 ring-primary-500' : 'border border-gray-200'
    }`}>
      {featured && (
        <div className="bg-primary-500 text-white text-xs font-semibold px-3 py-1 text-center">
          FEATURED
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">{api.name}</h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {api.category}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{api.description}</p>
        
        <div className="mb-4">
          <p className="text-sm text-gray-500">
            <span className="font-medium">Pricing:</span> {api.pricing}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {api.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary-100 text-primary-800"
            >
              {tag}
            </span>
          ))}
          {api.tags.length > 3 && (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
              +{api.tags.length - 3} more
            </span>
          )}
        </div>
        
        <div className="flex space-x-3">
          <a
            href={api.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-md text-center transition-colors"
          >
            View Docs
          </a>
          <button className="px-4 py-2 text-primary-600 border border-primary-600 rounded-md text-sm font-medium hover:bg-primary-50 transition-colors">
            Save
          </button>
        </div>
      </div>
    </div>
  )
}