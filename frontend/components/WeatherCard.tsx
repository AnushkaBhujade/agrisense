'use client'

import { useWeather } from "@/hooks/useWeather"
import { useLocation } from "@/hooks/useLocation"

// ===== TYPES =====
type DailyWeather = {
  day: string
  date: string
  icon: string
  condition: string
  high: number
  low: number
  humidity: number
  rainChance: number
}

type TodayWeather = {
  temp: number
  feelsLike: number
  humidity: number
  windSpeed: number
  condition: string
  icon: string
  uvIndex: number
  visibility: number
}

type WeatherCardProps = {
  lat: number
  lon: number
}

// ===== FALLBACK =====
function generateWeatherData(lat: number, lon: number) {
  const base = Math.round((lat + lon) % 5)

  const today: TodayWeather = {
    temp: 30 + base,
    feelsLike: 33 + base,
    humidity: 60,
    windSpeed: 10,
    condition: "Sunny",
    icon: "☀️",
    uvIndex: 6,
    visibility: 8,
  }

  const weekly: DailyWeather[] = Array.from({ length: 7 }, (_, i) => ({
    day:
      i === 0
        ? "Today"
        : new Date(Date.now() + i * 86400000).toLocaleDateString("en-IN", {
            weekday: "short",
          }),
    date: new Date(Date.now() + i * 86400000).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    }),
    icon: i % 2 === 0 ? "☀️" : "🌧️",
    condition: i % 2 === 0 ? "Clear" : "Rainy",
    high: 32 - i,
    low: 22 + i,
    humidity: 60,
    rainChance: i * 10,
  }))

  return { today, weekly }
}

// ===== COMPONENT =====
export default function WeatherCard({ lat, lon }: WeatherCardProps) {
  const { data, loading, error } = useWeather(lat, lon)
  const { location } = useLocation(lat, lon)

  let today: TodayWeather
  let weekly: DailyWeather[]

  // ===== API DATA =====
  if (!loading && data && data.daily) {
    weekly = data.daily.time.map((date: string, i: number) => ({
      day:
        i === 0
          ? "Today"
          : new Date(date).toLocaleDateString("en-IN", {
              weekday: "short",
            }),
      date: new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      icon: data.daily.precipitation_sum[i] > 5 ? "🌧️" : "☀️",
      condition: data.daily.precipitation_sum[i] > 5 ? "Rainy" : "Clear",
      high: data.daily.temperature_2m_max[i],
      low: data.daily.temperature_2m_min[i],
      humidity: 60,
      rainChance: Math.round(data.daily.precipitation_sum[i] * 10),
    }))

    today = {
      temp: data.daily.temperature_2m_max[0],
      feelsLike: data.daily.temperature_2m_max[0] + 2,
      humidity: 60,
      windSpeed: 10,
      condition: weekly[0].condition,
      icon: weekly[0].icon,
      uvIndex: 6,
      visibility: 8,
    }
  } else {
    // ===== FALLBACK =====
    const fallback = generateWeatherData(lat, lon)
    today = fallback.today
    weekly = fallback.weekly
  }

  // ===== LOADING UI =====
  if (loading) {
    return (
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 animate-pulse">
        <div className="h-6 bg-green-500/20 rounded w-48 mb-4"></div>
        <div className="h-24 bg-green-500/10 rounded-xl mb-4"></div>
      </div>
    )
  }

  const getRainColor = (chance: number) => {
    if (chance >= 60) return "text-blue-400"
    if (chance >= 30) return "text-cyan-400"
    return "text-green-400/60"
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20">

      {/* HEADER */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-3 h-3 bg-sky-400 rounded-full animate-pulse"></div>

        <h3 className="text-2xl font-semibold text-white">
          Weather Forecast
        </h3>

        {/* ✅ DYNAMIC LOCATION */}
        <span className="ml-auto text-xs text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
          {location
            ? `${location.district}, ${location.state}`
            : "Fetching location..."}
        </span>
      </div>

      {/* TODAY */}
      <div className="bg-gradient-to-br from-sky-900/40 to-blue-900/30 rounded-xl p-5 border border-sky-500/20 mb-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sky-300 text-sm mb-1">Today</p>

            <div className="flex items-end gap-3">
              <span className="text-5xl font-bold text-white">
                {today.temp}°C
              </span>

              <span className="text-sky-300 text-lg">
                {today.icon} {today.condition}
              </span>
            </div>

            <p className="text-white/50 text-sm">
              Feels like {today.feelsLike}°C
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-3 text-right">
            <div className="bg-sky-950/40 rounded-lg p-2 text-center">
              <p className="text-white/50 text-xs">Humidity</p>
              <p className="text-sky-300 font-bold text-sm">
                {today.humidity}%
              </p>
            </div>

            <div className="bg-sky-950/40 rounded-lg p-2 text-center">
              <p className="text-white/50 text-xs">Wind</p>
              <p className="text-sky-300 font-bold text-sm">
                {today.windSpeed} km/h
              </p>
            </div>

            <div className="bg-sky-950/40 rounded-lg p-2 text-center">
              <p className="text-white/50 text-xs">UV</p>
              <p className="text-yellow-300 font-bold text-sm">
                {today.uvIndex}
              </p>
            </div>

            <div className="bg-sky-950/40 rounded-lg p-2 text-center">
              <p className="text-white/50 text-xs">Visibility</p>
              <p className="text-sky-300 font-bold text-sm">
                {today.visibility} km
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* WEEKLY */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {weekly.map((day, idx) => (
          <div
            key={idx}
            className={`bg-gradient-to-br from-green-950/80 to-green-900/50 rounded-xl p-3 border text-center ${
              idx === 0
                ? "border-sky-500/40 ring-2 ring-sky-500/20"
                : "border-green-500/20"
            }`}
          >
            <p className="text-xs text-green-300">{day.day}</p>
            <p className="text-white/40 text-xs">{day.date}</p>

            <div className="text-3xl my-2">{day.icon}</div>

            <div className="text-xs text-white/60 mb-2">
              {day.condition}
            </div>

            <div className="text-xs">
              <span className="text-orange-300">{day.high}°</span> /
              <span className="text-blue-300"> {day.low}°</span>
            </div>

            <div className="mt-2 text-xs">
              🌧️{" "}
              <span className={getRainColor(day.rainChance)}>
                {day.rainChance}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}