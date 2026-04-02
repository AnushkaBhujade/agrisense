"use client"

import { useEffect, useState } from "react"
import Navbar from "@/components/Navbar"

export default function ExpertAnalysisPage() {
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem("analysisData")
    if (stored) {
      setData(JSON.parse(stored))
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {!data ? (
          <div className="text-white bg-white/5 p-6 rounded-xl border border-green-500/20">
            No analysis data found. Please complete a crop recommendation first.
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-white mb-6">
              🧠 Expert Analysis
            </h1>

            <div className="bg-white/5 p-6 rounded-xl border border-green-500/20">
              <p><b>Recommended Crop:</b> {data.crop_recommendation.recommended_crop}</p>

              <p className="mt-4 text-green-300">
                Here you can later add:
              </p>

              <ul className="mt-2 list-disc ml-6 text-sm">
                <li>Why this crop is recommended</li>
                <li>Soil suitability analysis</li>
                <li>Yield prediction</li>
                <li>Market demand insights</li>
              </ul>
            </div>
          </>
        )}
      </main>
    </div>
  )
}