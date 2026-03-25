import Link from "next/link";
import WeatherWidget from "./components/WeatherWidget";
import styles from "./page.module.css";

// Dummy data for Market Ticker
const marketCrops = [
  { name: "Wheat (Lokwan)", price: "₹2,450 / 100kg", change: "+4.2%", up: true },
  { name: "Rice (Basmati)", price: "₹4,100 / 100kg", change: "-1.5%", up: false },
  { name: "Soybean", price: "₹4,800 / 100kg", change: "+2.1%", up: true },
  { name: "Cotton", price: "₹7,200 / 100kg", change: "+0.8%", up: true },
  { name: "Maize", price: "₹1,950 / 100kg", change: "-0.5%", up: false },
  { name: "Sugarcane", price: "₹315 / 100kg", change: "0.0%", up: true },
  { name: "Onion", price: "₹1,200 / 100kg", change: "+12.4%", up: true },
  { name: "Groundnut", price: "₹6,100 / 100kg", change: "+3.2%", up: true },
  { name: "Turmeric", price: "₹14,200 / 100kg", change: "+8.5%", up: true },
];

export default function Home() {
  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.bentoGrid}>
        
        {/* Hero Card: 5 cols, 7 rows */}
        <div className={`card ${styles.heroCard} delay-100`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '3rem', background: 'var(--card-bg)', border: '1px solid var(--glass-border)', padding: '0.2rem 0.5rem', borderRadius: '50%', boxShadow: 'var(--shadow-md)' }}>👨‍🌾</div>
            <h1 className={styles.heroTitle} style={{ marginBottom: 0 }}>
              Understand my field
              <br />
              <span style={{ color: "var(--primary-color)" }}>and get started.</span>
            </h1>
          </div>
          <p className={styles.heroSubtitle}>
            Transform your farm with cutting-edge agriculture tech. We combine intelligent heuristic models with real-time weather metrics to provide you with bespoke crop and fertilizer recommendations. No more guesswork, just pure growth.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/my-field" className="btn btn-primary" style={{ padding: "1.2rem 2.5rem", fontSize: "1.1rem" }}>
              Start Analysis Now ➔
            </Link>
            <Link href="/hub" className="btn btn-secondary" style={{ padding: "1.2rem 2.5rem", fontSize: "1.1rem", border: "1px solid var(--border-color)" }}>
              Explore the Hub
            </Link>
          </div>
          {/* Decorative graphic/orb for hero */}
          <div style={{ position: 'absolute', right: '-10%', top: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, var(--secondary-light) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
          <div style={{ position: 'absolute', left: '-5%', bottom: '-20%', width: '400px', height: '400px', background: 'radial-gradient(circle, var(--primary-light) 0%, transparent 60%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
        </div>

        {/* Schemes Card: 4 cols, 3 rows */}
        <div className={`card ${styles.schemesCard} delay-200`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: "1.4rem", margin: 0 }}>Active Gov Schemes</h2>
            <span style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', background: 'var(--primary-light)', color: 'var(--primary-color)', borderRadius: '100px', fontWeight: 600 }}>Live Data</span>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>Leverage these subsidies to reduce costs.</p>
          <ul className={styles.schemesList}>
            <li className={styles.schemeItem}>
              <strong style={{ display: 'block', color: 'var(--text-color)', marginBottom: '0.2rem' }}>PM-KISAN Yojana</strong>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>₹6,000 / year direct income support via DBT.</span>
            </li>
            <li className={styles.schemeItem}>
              <strong style={{ display: 'block', color: 'var(--text-color)', marginBottom: '0.2rem' }}>Kisan Credit Card</strong>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Subsidized short-term loans up to ₹3 lakh.</span>
            </li>
          </ul>
        </div>

        {/* Weather Card: 4 cols, 4 rows */}
        <div className={`card ${styles.weatherCard} delay-300`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: "1.4rem", margin: 0 }}>Extended Weather</h2>
            <span style={{ fontSize: '1.2rem' }}>🌤️</span>
          </div>
          <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <WeatherWidget />
          </div>
        </div>

        {/* Market Ticker Card: 3 cols, 7 rows */}
        <div className={`card ${styles.marketCard} delay-100`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: "1.4rem", margin: 0 }}>Live Crop Market</h2>
            <span style={{ display: 'flex', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', animation: 'pulse 2s infinite' }}></span>
            </span>
          </div>
          
          <div className={styles.tickerScroll}>
            {marketCrops.map((crop, idx) => (
              <div key={idx} className={styles.tickerItem}>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{crop.name}</div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>{crop.price}</div>
                  <div style={{ 
                    color: crop.up ? "var(--primary-color)" : "#ef4444", 
                    fontWeight: 600, 
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '4px'
                  }}>
                    {crop.up ? '▲' : '▼'} {crop.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
              70% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
              100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
            }
          `}} />
        </div>

      </div>
    </div>
  );
}
