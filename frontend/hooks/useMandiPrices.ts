import { useState } from "react"   // ✅ ADD THIS

export function useMandiPrices() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetchPrices = async ({ state, district, commodity, date }: any) => {
    console.log("📡 Fetching mandi prices with:", {
      state,
      district,
      commodity,
      date
    })

    try {
      setLoading(true)

      let url = `http://localhost:8000/api/mandi/prices?state=${state}&district=${district}&limit=50&offset=0`

      if (commodity) url += `&commodity=${commodity}`
      if (date) url += `&date=${date}`

      console.log("🌐 API URL:", url)

      const res = await fetch(url)
      const json = await res.json()

      console.log("✅ API Response:", json)

      setData(json.results || [])

    } catch (err) {
      console.error("❌ API ERROR:", err)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, fetchPrices }
}