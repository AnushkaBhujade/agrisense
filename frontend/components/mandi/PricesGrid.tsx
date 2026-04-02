import PriceCard from "./PriceCard"
import { FALLBACK_DATA } from "@/constants/fallbackData"
import { useMemo } from "react"

export default function PricesGrid({ data, error }: any) {

  const isFallback = error || !data || data.length === 0

  // 🔥 Shuffle ONLY once
  const shuffledFallback = useMemo(() => {
    return [...FALLBACK_DATA].sort(() => Math.random() - 0.5)
  }, [])

  const finalData = isFallback ? shuffledFallback : data

  return (
    <div className="mt-6">

      {/* 🔥 BANNER */}
      <div className={`mb-4 p-4 rounded-lg border ${
        isFallback
          ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-300"
          : "bg-blue-500/10 border-blue-500/30 text-blue-300"
      }`}>
        {isFallback ? (
          <>
            ⚠️ Live mandi data unavailable.
            <br />
            Showing sample data. Government API may be slow or unstable.
          </>
        ) : (
          <>
            ℹ️ Data sourced from Government of India mandi portal.
            <br />
            Prices are indicative and may vary across markets.
          </>
        )}
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-4">
        {finalData.map((item: any, i: number) => (
          <PriceCard key={i} item={item} isFallback={isFallback} />
        ))}
      </div>
    </div>
  )
}