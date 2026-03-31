import { apis, categories } from '@/data/apis'
import { APICard } from '@/components/APICard'
import { Hero } from '@/components/Hero'
import { CategoryFilter } from '@/components/CategoryFilter'
import { SearchBar } from '@/components/SearchBar'

export default function Home() {
  const featuredAPIs = apis.filter(api => api.featured)

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">AI Agent Hub</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#apis" className="text-gray-600 hover:text-gray-900">APIs</a>
              <a href="#workflows" className="text-gray-600 hover:text-gray-900">Workflows</a>
              <a href="#guides" className="text-gray-600 hover:text-gray-900">Guides</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Featured APIs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Featured APIs for AI Agents</h2>
            <p className="mt-4 text-xl text-gray-600">
              The most popular APIs for building powerful AI automation workflows
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredAPIs.map((api) => (
              <APICard key={api.id} api={api} featured />
            ))}
          </div>
        </div>
      </section>

      {/* All APIs */}
      <section id="apis" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Browse All APIs</h2>
            <p className="mt-4 text-xl text-gray-600">
              Find the perfect APIs for your AI agent workflows
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <SearchBar />
            <CategoryFilter categories={categories} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apis.map((api) => (
              <APICard key={api.id} api={api} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-white text-lg font-semibold">AI Agent Hub</h3>
            <p className="mt-2 text-gray-400">
              Your marketplace for AI agent APIs and workflows
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}