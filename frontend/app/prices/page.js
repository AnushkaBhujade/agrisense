export default function Prices() {
  const cropPrices = [
    { name: "Wheat", price: "₹2,275 / Quintal", trend: "up", percentage: "+1.2%" },
    { name: "Rice (Paddy)", price: "₹2,183 / Quintal", trend: "up", percentage: "+2.5%" },
    { name: "Maize", price: "₹2,090 / Quintal", trend: "down", percentage: "-0.8%" },
    { name: "Cotton", price: "₹6,620 / Quintal", trend: "up", percentage: "+3.1%" },
    { name: "Soybean", price: "₹4,600 / Quintal", trend: "down", percentage: "-1.5%" },
    { name: "Sugarcane", price: "₹340 / Quintal", trend: "up", percentage: "+0.5%" },
  ];

  return (
    <div className="container animate-fade-in">
      <h1 style={{textAlign: 'center', marginBottom: '1rem'}}>Live Market Prices</h1>
      <p style={{textAlign: 'center', opacity: 0.8, marginBottom: '3rem'}}>Current MSP and Mandi prices across Indian markets.</p>
      
      <div className="grid">
        {cropPrices.map((crop, i) => (
          <div className="card delay-100" key={i}>
            <h2>{crop.name}</h2>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem'}}>
              <span style={{fontSize: '1.5rem', fontWeight: 600}}>{crop.price}</span>
              <span style={{
                color: crop.trend === 'up' ? 'var(--primary-color)' : '#ef4444',
                fontWeight: 600,
                background: crop.trend === 'up' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem'
              }}>
                {crop.trend === 'up' ? '↑' : '↓'} {crop.percentage}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
