export default function PriceCard({ item, isFallback }: any) {
  return (
    <div className="bg-white/5 border border-green-500/20 rounded-xl p-4 relative">

      {isFallback && (
        <span className="absolute top-2 right-2 text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">
          Sample
        </span>
      )}

      <h3 className="text-lg font-bold text-white">
        {item.commodity}
      </h3>

      <p className="text-green-300 text-sm">
        {item.market}
      </p>

      <div className="mt-2 text-white text-xl font-semibold">
        ₹{item.modal_price}
      </div>

      <div className="text-sm text-green-400">
        Min: ₹{item.min_price} | Max: ₹{item.max_price}
      </div>

      <div className="text-xs text-green-500 mt-2">
        {item.date}
      </div>
    </div>
  )
}