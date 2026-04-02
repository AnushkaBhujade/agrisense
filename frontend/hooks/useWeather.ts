import { useEffect, useState } from "react"

export function useWeather(lat: number, lon: number) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!lat || !lon) return

    const fetchWeather = async () => {
      try {
        setLoading(true)

        const res = await fetch(
          `http://localhost:8000/api/weather/forecast?lat=${lat}&lon=${lon}`
        )

        if (!res.ok) throw new Error("API failed")

        const json = await res.json()
        setData(json)
      } catch (err) {
        console.error("Weather API error:", err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [lat, lon])

  return { data, loading, error }
}