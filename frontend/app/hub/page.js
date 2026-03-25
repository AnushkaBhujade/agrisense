import Link from "next/link";

export default function Hub() {
  return (
    <div className="container animate-fade-in">
      <h1 style={{textAlign: 'center', margin: '2rem 0'}}>Recommendation Hub</h1>
      <p style={{textAlign: 'center', opacity: 0.8, marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto'}}>
        Select a tool below. Our AI systems will analyze your location, weather parameters, and soil details to give you the best advice.
      </p>
      
      <div className="grid">
        <div className="card delay-100" style={{textAlign: 'center'}}>
          <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🌾</div>
          <h2 style={{marginBottom: '1rem'}}>Crop Recommendation</h2>
          <p style={{opacity: 0.8, marginBottom: '2rem'}}>Discover the optimal crops to plant based on soil nutrients and geographical coordinates.</p>
          <Link href="/crop-recommendation" className="btn btn-primary" style={{width: '100%'}}>Start Crop Recommender</Link>
        </div>
        
        <div className="card delay-200" style={{textAlign: 'center'}}>
          <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🧪</div>
          <h2 style={{marginBottom: '1rem'}}>Fertilizer Strategy</h2>
          <p style={{opacity: 0.8, marginBottom: '2rem'}}>Get real-time tailored fertilizer plans to maximize yield and minimize chemical footprint.</p>
          <Link href="/fertilizer-recommendation" className="btn btn-secondary" style={{width: '100%'}}>Start Fertilizer Strategy</Link>
        </div>
      </div>
    </div>
  );
}
