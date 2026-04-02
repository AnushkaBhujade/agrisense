"use client"

import { useState, useEffect } from "react"

export default function ResultCard({ result, location, onDetailedAnalysis, loading }: any) {

  const [analysisInput, setAnalysisInput] = useState<any>(null)
  const [language, setLanguage] = useState("English")

  useEffect(() => {
    if (!result) return

    const rec = result.crop_recommendation
    const input = result.input_summary

    setAnalysisInput({
      nitrogen: input.N,
      phosphorus: input.P,
      potassium: input.K,
      ph: input.pH,
      temperature: input.temperature,
      humidity: input.humidity,
      rainfall: input.rainfall,
      crop: rec.recommended_crop,
      top_crops: rec.top_3.map((c: any) => ({ crop: c.crop })),
      location: location?.city || "",
      district: location?.district || "",
      state: location?.state || "",
      language: "English",
      user_note: ""
    })
  }, [result, location])

  if (!result || !analysisInput) return null

  const rec = result.crop_recommendation
  const tips = result.cost_optimization

  const updateField = (field: string, value: any) => {
    setAnalysisInput((prev: any) => ({
      ...prev,
      [field]: value
    }))
  }

  const getEmojiForCrop = (crop: string) => {
    const cropEmojis: any = {
      rice: "🍚", wheat: "🌾", corn: "🌽", sugarcane: "🧃", cotton: "🤍",
      soybean: "🟤", pulses: "🫘", potato: "🥔", tomato: "🍅", onion: "🧅",
      carrot: "🥕", cucumber: "🥒", spinach: "🥬", chilly: "🌶️", garlic: "🧄"
    }
    const cropLower = crop.toLowerCase()
    return Object.entries(cropEmojis).find(([key]) => cropLower.includes(key))?.[1] || "🌾"
  }

  return (
    <div className="space-y-6">

      {/* MAIN RECOMMENDATION */}
      <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/20">

        {/* HEADER */}
        <div className="text-center space-y-4 mb-8">
          <div className="text-7xl animate-pulse">
            {getEmojiForCrop(rec.recommended_crop)}
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl text-white font-bold">
              {rec.recommended_crop}
            </h2>
            <p className="text-emerald-200 text-lg">
              ✅ Best suited for your farm conditions
            </p>
          </div>
        </div>

        {/* RECOMMENDATION DETAILS */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 rounded-xl p-4 border border-emerald-500/20">
            <p className="text-emerald-200 text-sm mb-1">Confidence</p>
            <p className="text-2xl font-bold text-emerald-300">{rec.confidence_score || "High"}</p>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-emerald-500/20">
            <p className="text-emerald-200 text-sm mb-1">Season</p>
            <p className="text-2xl font-bold text-teal-300">{rec.season || "Suitable"}</p>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-emerald-500/20">
            <p className="text-emerald-200 text-sm mb-1">Yield Potential</p>
            <p className="text-2xl font-bold text-yellow-300">{rec.estimated_yield || "High"}</p>
          </div>
        </div>

        {/* TOP ALTERNATIVES */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-emerald-300 mb-3">🏆 Top Alternative Crops</h3>
          <div className="grid md:grid-cols-3 gap-3">
            {rec.top_3.map((item: any, i: number) => (
              <div
                key={i}
                className="bg-white/5 p-4 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getEmojiForCrop(item.crop)}</span>
                  <div>
                    <p className="text-white font-semibold">{item.crop}</p>
                    {item.confidence && (
                      <p className="text-emerald-200 text-xs">Score: {item.confidence}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COST OPTIMIZATION TIPS */}
        {tips && tips.tips && (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
            <h4 className="text-amber-300 font-semibold mb-3">💰 Cost Optimization Tips</h4>
            <ul className="space-y-2">
              {tips.tips.map((t: string, i: number) => (
                <li key={i} className="text-amber-100 text-sm flex gap-2">
                  <span className="flex-shrink-0">→</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>

      {/* REFINEMENT SECTION */}
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/20 space-y-4">

        <h3 className="text-lg font-bold text-emerald-300">🔧 Refine for Detailed Analysis</h3>

        {/* SOIL PARAMS */}
        <div className="space-y-2">
          <label className="text-emerald-200 text-sm font-semibold">Soil Parameters (NPK)</label>
          <div className="grid grid-cols-3 gap-2">
            {["nitrogen", "phosphorus", "potassium"].map((key) => (
              <input
                key={key}
                value={analysisInput[key]}
                onChange={(e) => updateField(key, e.target.value)}
                className="p-2 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm"
                placeholder={key}
                type="number"
                step="0.1"
              />
            ))}
          </div>
        </div>

        {/* CLIMATE */}
        <div className="space-y-2">
          <label className="text-emerald-200 text-sm font-semibold">Climate Parameters</label>
          <div className="grid grid-cols-3 gap-2">
            {["temperature", "humidity", "rainfall"].map((key) => (
              <input
                key={key}
                value={analysisInput[key]}
                onChange={(e) => updateField(key, e.target.value)}
                className="p-2 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm"
                placeholder={key}
                type="number"
                step="0.1"
              />
            ))}
          </div>
        </div>

        {/* LOCATION */}
        <div className="space-y-2">
          <label className="text-emerald-200 text-sm font-semibold">Location</label>
          <div className="grid md:grid-cols-3 gap-2">
            <input
              placeholder="State"
              value={analysisInput.state}
              onChange={(e) => updateField("state", e.target.value)}
              className="p-2 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm"
            />
            <input
              placeholder="District"
              value={analysisInput.district}
              onChange={(e) => updateField("district", e.target.value)}
              className="p-2 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm"
            />
            <input
              placeholder="City"
              value={analysisInput.location}
              onChange={(e) => updateField("location", e.target.value)}
              className="p-2 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm"
            />
          </div>
        </div>

        {/* LANGUAGE & NOTES */}
        <div className="grid md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="text-emerald-200 text-sm font-semibold">Report Language</label>
            <select
              value={analysisInput.language}
              onChange={(e) => updateField("language", e.target.value)}
              className="w-full p-2 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-emerald-200 text-sm font-semibold">pH</label>
            <input
              value={analysisInput.ph}
              onChange={(e) => updateField("ph", e.target.value)}
              className="p-2 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm"
              type="number"
              step="0.1"
            />
          </div>
        </div>

        {/* USER NOTES */}
        <div className="space-y-2">
          <label className="text-emerald-200 text-sm font-semibold">Additional Notes</label>
          <textarea
            placeholder="Any special conditions, pest issues, or requirements..."
            value={analysisInput.user_note}
            onChange={(e) => updateField("user_note", e.target.value)}
            className="w-full p-3 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none text-sm resize-none"
            rows={3}
          />
        </div>

      </div>

      {/* DETAILED ANALYSIS BUTTON */}
      <button
        onClick={() => onDetailedAnalysis(analysisInput)}
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-xl text-white font-bold text-lg transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
      >
        {loading ? "🤖 Generating Expert Report..." : "🧠 Get Detailed AI Analysis & Report"}
      </button>

    </div>
  )
}