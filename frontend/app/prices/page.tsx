'use client'

import Navbar from "@/components/Navbar"
import FiltersBar from "@/components/mandi/FiltersBar"
import PricesGrid from "@/components/mandi/PricesGrid"
import { useMandiPrices } from "@/hooks/useMandiPrices"

export default function MarketPage() {

  const { data, loading, error, fetchPrices } = useMandiPrices()

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6">

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-6">
          Mandi Live Prices
        </h1>

        {/* Filters */}
        <FiltersBar onSearch={fetchPrices} />

        {/* Loading */}
        {loading && (
          <p className="text-green-300 mt-6">Loading prices...</p>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-400 mt-6">Failed to fetch data</p>
        )}

        {/* Data */}
        {!loading && data.length > 0 && (
          <PricesGrid data={data} />
        )}

      </main>
    </div>
  )
}
// 'use client';

// import React, { useState, useEffect } from 'react';
// import {
//   TrendingUp, TrendingDown, DollarSign, Search, Filter,
//   MapPin, Calendar, Info, RefreshCw, BarChart3, Wheat,
//   Apple, Leaf, PackageCheck
// } from 'lucide-react';
// import Navbar from "@/components/Navbar";

// export default function CropPricesPage() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [selectedState, setSelectedState] = useState('All States');
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [expandedCrop, setExpandedCrop] = useState<number | null>(null);

//   // Sample crop price data (replace with actual API data)
//   const cropPrices = [
//     {
//       id: 1,
//       name: 'Rice (Paddy)',
//       category: 'Cereals',
//       icon: '🌾',
//       currentPrice: 2100,
//       previousPrice: 2050,
//       unit: 'quintal',
//       state: 'Punjab',
//       market: 'Ludhiana Mandi',
//       lastUpdated: '2 hours ago',
//       trend: 'up',
//       change: 2.4,
//       minPrice: 1950,
//       maxPrice: 2200,
//       description: 'Premium quality basmati rice. High demand in northern markets.',
//       forecast: 'Expected to rise by 3-5% in next month due to festival season.'
//     },
//     {
//       id: 2,
//       name: 'Wheat',
//       category: 'Cereals',
//       icon: '🌾',
//       currentPrice: 2125,
//       previousPrice: 2175,
//       unit: 'quintal',
//       state: 'Madhya Pradesh',
//       market: 'Indore Mandi',
//       lastUpdated: '1 hour ago',
//       trend: 'down',
//       change: -2.3,
//       minPrice: 2050,
//       maxPrice: 2250,
//       description: 'Good quality wheat with 12% moisture content.',
//       forecast: 'Stable prices expected with adequate government procurement.'
//     },
//     {
//       id: 3,
//       name: 'Tomato',
//       category: 'Vegetables',
//       icon: '🍅',
//       currentPrice: 1800,
//       previousPrice: 2200,
//       unit: 'quintal',
//       state: 'Karnataka',
//       market: 'Bangalore Market',
//       lastUpdated: '30 mins ago',
//       trend: 'down',
//       change: -18.2,
//       minPrice: 1500,
//       maxPrice: 2500,
//       description: 'Fresh tomatoes, grade A quality.',
//       forecast: 'Prices may stabilize as new harvest arrives in markets.'
//     },
//     {
//       id: 4,
//       name: 'Onion',
//       category: 'Vegetables',
//       icon: '🧅',
//       currentPrice: 3500,
//       previousPrice: 3200,
//       unit: 'quintal',
//       state: 'Maharashtra',
//       market: 'Nashik APMC',
//       lastUpdated: '45 mins ago',
//       trend: 'up',
//       change: 9.4,
//       minPrice: 2800,
//       maxPrice: 4000,
//       description: 'Red onions, medium to large size.',
//       forecast: 'Upward trend expected to continue for 2-3 weeks.'
//     },
//     {
//       id: 5,
//       name: 'Cotton',
//       category: 'Cash Crops',
//       icon: '☁️',
//       currentPrice: 7800,
//       previousPrice: 7650,
//       unit: 'quintal',
//       state: 'Gujarat',
//       market: 'Rajkot Mandi',
//       lastUpdated: '3 hours ago',
//       trend: 'up',
//       change: 2.0,
//       minPrice: 7200,
//       maxPrice: 8200,
//       description: 'Long staple cotton, export quality.',
//       forecast: 'International demand driving prices upward.'
//     },
//     {
//       id: 6,
//       name: 'Sugarcane',
//       category: 'Cash Crops',
//       icon: '🎋',
//       currentPrice: 350,
//       previousPrice: 345,
//       unit: 'quintal',
//       state: 'Uttar Pradesh',
//       market: 'Meerut Sugar Mill',
//       lastUpdated: '5 hours ago',
//       trend: 'up',
//       change: 1.4,
//       minPrice: 330,
//       maxPrice: 370,
//       description: 'Fresh sugarcane with good sucrose content.',
//       forecast: 'Steady demand from sugar mills, stable prices ahead.'
//     },
//     {
//       id: 7,
//       name: 'Potato',
//       category: 'Vegetables',
//       icon: '🥔',
//       currentPrice: 1200,
//       previousPrice: 1250,
//       unit: 'quintal',
//       state: 'West Bengal',
//       market: 'Kolkata Market',
//       lastUpdated: '2 hours ago',
//       trend: 'down',
//       change: -4.0,
//       minPrice: 1000,
//       maxPrice: 1400,
//       description: 'Good quality potatoes, suitable for storage.',
//       forecast: 'Prices expected to remain stable with good storage stock.'
//     },
//     {
//       id: 8,
//       name: 'Mango',
//       category: 'Fruits',
//       icon: '🥭',
//       currentPrice: 4500,
//       previousPrice: 4200,
//       unit: 'quintal',
//       state: 'Andhra Pradesh',
//       market: 'Rajahmundry Market',
//       lastUpdated: '1 hour ago',
//       trend: 'up',
//       change: 7.1,
//       minPrice: 3800,
//       maxPrice: 5000,
//       description: 'Alphonso mangoes, premium grade.',
//       forecast: 'Peak season prices, expected to moderate next month.'
//     }
//   ];

//   const categories = ['All', 'Cereals', 'Vegetables', 'Fruits', 'Cash Crops'];
//   const states = ['All States', 'Punjab', 'Madhya Pradesh', 'Karnataka', 'Maharashtra', 'Gujarat', 'Uttar Pradesh', 'West Bengal', 'Andhra Pradesh'];

//   // Filter crops based on search and category
//   const filteredCrops = cropPrices.filter(crop => {
//     const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesCategory = selectedCategory === 'All' || crop.category === selectedCategory;
//     const matchesState = selectedState === 'All States' || crop.state === selectedState;
//     return matchesSearch && matchesCategory && matchesState;
//   });

//   const handleRefresh = () => {
//     setIsRefreshing(true);
//     setTimeout(() => {
//       setIsRefreshing(false);
//     }, 1500);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
//       <Navbar />
//       <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        
//         {/* Header Section */}
//         <div className="mb-6 md:mb-8">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
//                 <BarChart3 className="w-8 h-8 md:w-10 md:h-10 text-green-400" />
//                 Crop Market Prices
//               </h1>
//               <p className="text-green-300 text-sm md:text-base">
//                 Real-time agricultural commodity prices across India
//               </p>
//             </div>
//             <button
//               onClick={handleRefresh}
//               className={`p-3 bg-green-600/20 hover:bg-green-600/30 rounded-full border border-green-500/30 transition-all ${isRefreshing ? 'animate-spin' : ''}`}
//               title="Refresh prices"
//             >
//               <RefreshCw className="w-5 h-5 text-green-400" />
//             </button>
//           </div>

//           {/* Info Banner */}
//           <div className="bg-blue-600/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3">
//             <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
//             <div className="text-sm text-blue-200">
//               <p className="font-semibold mb-1">Market Information</p>
//               <p className="text-blue-300/80">
//                 Prices are indicative and may vary by location. Always verify with your local mandi before making trading decisions. 
//                 Data updated regularly from major agricultural markets across India.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Filters Section */}
//         <div className="mb-6 space-y-4">
//           {/* Search Bar */}
//           <div className="relative">
//             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400" />
//             <input
//               type="text"
//               placeholder="Search crops..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-12 pr-4 py-3 bg-white/5 border border-green-500/30 rounded-xl text-white placeholder-green-400/50 focus:outline-none focus:border-green-500/60"
//             />
//           </div>

//           {/* Category and State Filters */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Category Filter */}
//             <div className="bg-white/5 border border-green-500/30 rounded-xl p-3">
//               <div className="flex items-center gap-2 mb-2">
//                 <Filter className="w-4 h-4 text-green-400" />
//                 <span className="text-green-300 text-sm font-semibold">Category</span>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {categories.map(category => (
//                   <button
//                     key={category}
//                     onClick={() => setSelectedCategory(category)}
//                     className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
//                       selectedCategory === category
//                         ? 'bg-green-600 text-white'
//                         : 'bg-white/5 text-green-300 hover:bg-white/10'
//                     }`}
//                   >
//                     {category}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* State Filter */}
//             <div className="bg-white/5 border border-green-500/30 rounded-xl p-3">
//               <div className="flex items-center gap-2 mb-2">
//                 <MapPin className="w-4 h-4 text-green-400" />
//                 <span className="text-green-300 text-sm font-semibold">State</span>
//               </div>
//               <select
//                 value={selectedState}
//                 onChange={(e) => setSelectedState(e.target.value)}
//                 className="w-full px-3 py-1.5 bg-white/5 border border-green-500/20 rounded-lg text-white text-sm focus:outline-none focus:border-green-500/60"
//               >
//                 {states.map(state => (
//                   <option key={state} value={state} className="bg-green-900">
//                     {state}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Results Count */}
//         <div className="mb-4 text-green-300 text-sm">
//           Showing {filteredCrops.length} crop{filteredCrops.length !== 1 ? 's' : ''}
//         </div>

//         {/* Crop Prices Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
//           {filteredCrops.map((crop) => {
//             const isExpanded = expandedCrop === crop.id;
//             const priceChange = crop.currentPrice - crop.previousPrice;
//             const isPositive = crop.trend === 'up';

//             return (
//               <div
//                 key={crop.id}
//                 className="bg-white/5 border border-green-500/20 rounded-xl overflow-hidden hover:border-green-500/40 transition-all"
//               >
//                 {/* Card Header */}
//                 <div className="p-4 md:p-5">
//                   <div className="flex items-start justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <div className="text-4xl">{crop.icon}</div>
//                       <div>
//                         <h3 className="text-lg font-bold text-white">{crop.name}</h3>
//                         <p className="text-xs text-green-400">{crop.category}</p>
//                       </div>
//                     </div>
//                     {isPositive ? (
//                       <TrendingUp className="w-5 h-5 text-green-400" />
//                     ) : (
//                       <TrendingDown className="w-5 h-5 text-red-400" />
//                     )}
//                   </div>

//                   {/* Price Display */}
//                   <div className="mb-3">
//                     <div className="flex items-baseline gap-2">
//                       <span className="text-2xl md:text-3xl font-bold text-white">
//                         ₹{crop.currentPrice.toLocaleString('en-IN')}
//                       </span>
//                       <span className="text-sm text-green-300">/{crop.unit}</span>
//                     </div>
//                     <div className={`flex items-center gap-1 mt-1 text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
//                       {isPositive ? '▲' : '▼'} {Math.abs(crop.change)}% 
//                       <span className="text-white/60">
//                         (₹{Math.abs(priceChange).toLocaleString('en-IN')})
//                       </span>
//                     </div>
//                   </div>

//                   {/* Location & Time */}
//                   <div className="space-y-1.5 mb-3 pb-3 border-b border-green-500/10">
//                     <div className="flex items-center gap-2 text-sm text-green-200">
//                       <MapPin className="w-4 h-4 text-green-400" />
//                       {crop.market}, {crop.state}
//                     </div>
//                     <div className="flex items-center gap-2 text-sm text-green-200">
//                       <Calendar className="w-4 h-4 text-green-400" />
//                       Updated {crop.lastUpdated}
//                     </div>
//                   </div>

//                   {/* Price Range */}
//                   <div className="mb-3">
//                     <div className="flex justify-between text-xs text-green-300 mb-1">
//                       <span>Min: ₹{crop.minPrice}</span>
//                       <span>Max: ₹{crop.maxPrice}</span>
//                     </div>
//                     <div className="w-full bg-green-950 rounded-full h-2">
//                       <div
//                         className="bg-gradient-to-r from-green-600 to-emerald-500 h-2 rounded-full"
//                         style={{
//                           width: `${((crop.currentPrice - crop.minPrice) / (crop.maxPrice - crop.minPrice)) * 100}%`
//                         }}
//                       />
//                     </div>
//                   </div>

//                   {/* Expand Button */}
//                   <button
//                     onClick={() => setExpandedCrop(isExpanded ? null : crop.id)}
//                     className="w-full py-2 bg-green-600/20 hover:bg-green-600/30 rounded-lg text-green-300 text-sm font-medium transition-all flex items-center justify-center gap-2"
//                   >
//                     {isExpanded ? 'Show Less' : 'View Details'}
//                     <Info className="w-4 h-4" />
//                   </button>
//                 </div>

//                 {/* Expanded Details */}
//                 {isExpanded && (
//                   <div className="px-4 md:px-5 pb-4 border-t border-green-500/10 bg-black/20 animate-slideDown">
//                     <div className="pt-4 space-y-3 text-sm">
//                       <div>
//                         <p className="text-green-400 font-semibold mb-1">Description:</p>
//                         <p className="text-green-200">{crop.description}</p>
//                       </div>
//                       <div>
//                         <p className="text-green-400 font-semibold mb-1">Market Forecast:</p>
//                         <p className="text-green-200">{crop.forecast}</p>
//                       </div>
//                       <div className="grid grid-cols-2 gap-2 pt-2">
//                         <div className="bg-green-950/50 rounded-lg p-2">
//                           <p className="text-xs text-green-400">Previous Price</p>
//                           <p className="text-white font-bold">₹{crop.previousPrice}</p>
//                         </div>
//                         <div className="bg-green-950/50 rounded-lg p-2">
//                           <p className="text-xs text-green-400">Change</p>
//                           <p className={`font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
//                             {isPositive ? '+' : ''}₹{priceChange}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>

//         {/* No Results */}
//         {filteredCrops.length === 0 && (
//           <div className="text-center py-12">
//             <PackageCheck className="w-16 h-16 text-green-400/30 mx-auto mb-4" />
//             <p className="text-green-300 text-lg">No crops found matching your filters</p>
//             <p className="text-green-400/60 text-sm mt-2">Try adjusting your search or filters</p>
//           </div>
//         )}

//         {/* Market Insights Section */}
//         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl p-4 md:p-6 border border-green-500/30">
//             <TrendingUp className="w-8 h-8 text-green-400 mb-3" />
//             <h3 className="text-xl font-bold text-white mb-2">Rising Markets</h3>
//             <p className="text-green-200 text-sm">
//               Cotton, Onion, and Mango prices showing upward trends this week
//             </p>
//           </div>

//           <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl p-4 md:p-6 border border-blue-500/30">
//             <BarChart3 className="w-8 h-8 text-blue-400 mb-3" />
//             <h3 className="text-xl font-bold text-white mb-2">Market Analysis</h3>
//             <p className="text-blue-200 text-sm">
//               Vegetable prices stabilizing after monsoon. Good harvest expected
//             </p>
//           </div>
//         </div>
//       </main>

//       <style jsx>{`
//         @keyframes slideDown {
//           from {
//             opacity: 0;
//             max-height: 0;
//           }
//           to {
//             opacity: 1;
//             max-height: 500px;
//           }
//         }

//         .animate-slideDown {
//           animation: slideDown 0.3s ease-out;
//         }
//       `}</style>
//     </div>
//   );
// }