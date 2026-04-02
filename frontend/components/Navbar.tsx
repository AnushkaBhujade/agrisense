"use client"

import { useRouter, usePathname } from "next/navigation"
import { Home, LogOut, Info, ArrowLeft } from "lucide-react"

export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    sessionStorage.removeItem("isAuthenticated")
    router.push("/login")
  }

  const isHome = pathname === "/home"

  return (
    <header className="sticky top-0 z-50 bg-green-950/80 backdrop-blur-lg border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => router.push('/home')} 
          className="flex items-center gap-3 group transition-transform hover:scale-105"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" viewBox="0 0 100 100" fill="none">
              <path d="M50 80 Q50 60 35 50 Q20 40 25 25" stroke="currentColor" strokeWidth="4" />
              <path d="M50 80 Q50 60 65 50 Q80 40 75 25" stroke="currentColor" strokeWidth="4" />
              <circle cx="50" cy="82" r="8" fill="currentColor" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">AgriSense</h1>
        </button>

        <div className="flex items-center gap-3">
          {!isHome && (
            <button
              onClick={() => router.back()}
              className="px-4 py-2 rounded-lg text-green-300 hover:text-white hover:bg-green-500/10 transition-all flex items-center gap-2 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back
            </button>
          )}

          <button
            onClick={() => router.push('/info')}
            className={`p-3 rounded-lg ${
                pathname === '/info' 
                ? 'bg-blue-500/40 text-white border-blue-400' 
                : 'bg-blue-500/20 text-blue-200 border-blue-500/30'
            } hover:bg-blue-500/30 border transition-all hover:scale-110 transform duration-300`}
            title="Information"
          >
            <Info className="w-5 h-5" />
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 transition-all flex items-center gap-2 hover:scale-105 transform duration-300"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
