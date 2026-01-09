import { useState } from 'react'
import SearchBar from './components/SearchBar'
import EmailCapture from './components/EmailCapture'

function App() {
  const [searchResult, setSearchResult] = useState(null)
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = (query) => {
    setIsSearching(true)
    setSearchResult(null)
    
    // Simulate search delay
    setTimeout(() => {
      setSearchResult(query)
      setIsSearching(false)
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center">
      {/* Navbar with Flag Colors */}
      <div className="w-full h-2 bg-gradient-to-r from-green-600 via-white to-red-600 shadow-sm"></div>
      
      <main className="container mx-auto px-4 py-16 md:py-24 flex flex-col items-center max-w-4xl text-center">
        
        {/* Header / Hero */}
        <div className="mb-12 space-y-4 animate-fade-in-down">
          <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Official 2026 Database Check
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Is Your Business Name <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Available?</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Search the Somaliland Business Registry before you print your signs. 
            Free instant check.
          </p>
        </div>

        {/* Search Section */}
        <div className="w-full mb-12">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Loading State */}
        {isSearching && (
          <div className="flex flex-col items-center space-y-3 animate-pulse">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-green-600 rounded-full animate-spin"></div>
            <p className="text-sm font-medium text-gray-500">Scanning Ministry Database...</p>
          </div>
        )}

        {/* Results Section */}
        {searchResult && !isSearching && (
          <EmailCapture businessName={searchResult} />
        )}

        {/* Trust Signals / Footer */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-slate-200 pt-12 w-full">
          <div>
            <h4 className="font-bold text-slate-900 text-2xl">3,400+</h4>
            <p className="text-slate-500 text-sm">Businesses Searched</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-2xl">100%</h4>
            <p className="text-slate-500 text-sm">Free Guidance</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-2xl">Verified</h4>
            <p className="text-slate-500 text-sm">M2 Creative Data</p>
          </div>
        </div>

      </main>
      
      <footer className="w-full py-6 text-center text-slate-400 text-sm">
        <p>&copy; 2026 M2 Creative. Making Business Simple.</p>
      </footer>
    </div>
  )
}

export default App
