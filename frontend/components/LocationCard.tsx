"use client"

import { useState, useEffect } from "react"

export default function LocationCard({ location, loading, onRefresh }: any) {
  const [weather, setWeather] = useState<any>(null)
  const [weatherLoading, setWeatherLoading] = useState(false)

  useEffect(() => {
    if (!location?.lat || !location?.lon) return

    fetchWeather(location.lat, location.lon)
  }, [location])

  const fetchWeather = async (lat: number, lon: number) => {
    try {
      setWeatherLoading(true)
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      )
      const data = await res.json()
      setWeather(data.current_weather)
    } catch (err) {
      console.error("Weather fetch error:", err)
    } finally {
      setWeatherLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-500/20 rounded-full animate-pulse"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-emerald-500/20 rounded-lg w-32 animate-pulse"></div>
            <div className="h-3 bg-emerald-500/10 rounded-lg w-24 animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!location) {
    return (
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/20 text-center">
        <p className="text-emerald-200">📍 Enable location services to auto-detect your area</p>
        <button
          onClick={onRefresh}
          className="mt-3 px-4 py-2 bg-emerald-600/20 border border-emerald-500/30 rounded-lg text-emerald-300 hover:bg-emerald-600/30 transition-all"
        >
          Try Again
        </button>
      </div>
    )
  }

  const getWeatherIcon = (code: number) => {
    if (code === 0) return "☀️"
    if (code === 1 || code === 2) return "🌤️"
    if (code === 3) return "☁️"
    if (code === 45 || code === 48) return "🌫️"
    if (code === 51 || code === 53 || code === 55) return "🌦️"
    if (code === 61 || code === 63 || code === 65) return "🌧️"
    if (code === 71 || code === 73 || code === 75) return "❄️"
    return "🌤️"
  }

  return (
    <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/20 space-y-4">

      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            📍 Your Location
          </h3>
        </div>
        <button
          onClick={onRefresh}
          className="px-3 py-1 bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/30 rounded-lg text-emerald-300 text-sm transition-all"
        >
          🔄 Refresh
        </button>
      </div>

      {/* LOCATION INFO */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* LEFT: Address */}
        <div className="space-y-3">
          <div>
            <p className="text-emerald-200 text-sm opacity-75">City</p>
            <p className="text-white text-lg font-semibold">{location.city || "N/A"}</p>
          </div>

          <div>
            <p className="text-emerald-200 text-sm opacity-75">District</p>
            <p className="text-white text-lg font-semibold">{location.district || "N/A"}</p>
          </div>

          <div>
            <p className="text-emerald-200 text-sm opacity-75">State</p>
            <p className="text-white text-lg font-semibold">{location.state || "N/A"}</p>
          </div>
        </div>

        {/* RIGHT: Coordinates & Weather */}
        <div className="space-y-3">
          <div>
            <p className="text-emerald-200 text-sm opacity-75">Coordinates</p>
            <p className="text-white text-sm font-mono">
              {location.lat?.toFixed(4)}° N, {location.lon?.toFixed(4)}° E
            </p>
          </div>

          {weather && !weatherLoading && (
            <div>
              <p className="text-emerald-200 text-sm opacity-75">Current Weather</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-3xl">{getWeatherIcon(weather.weather_code)}</span>
                <div>
                  <p className="text-white text-lg font-semibold">{weather.temperature}°C</p>
                  <p className="text-emerald-200 text-sm">Wind: {weather.wind_speed} km/h</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER NOTE */}
      <p className="text-emerald-200 text-xs opacity-60 border-t border-emerald-500/20 pt-4">
        ℹ️ Location auto-detected from your device. Ensure location services are enabled for accurate satellite data.
      </p>

    </div>
  )
}