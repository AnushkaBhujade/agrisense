"use client";

import { useState, useEffect } from "react";

export default function CropRecommendation() {
  const [formData, setFormData] = useState({
    nitrogen: "", phosphorus: "", potassium: "", ph: ""
  });
  const [location, setLocation] = useState({ lat: 28.6139, lon: 77.2090, cityName: "New Delhi" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [agentReport, setAgentReport] = useState("");

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({ lat: position.coords.latitude, lon: position.coords.longitude, cityName: "Current Location" });
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRecommend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setAgentReport("");

    try {
      // 1. Get recommendation
      const payload = {
        lat: location.lat,
        lon: location.lon,
        nitrogen: formData.nitrogen ? parseFloat(formData.nitrogen) : null,
        phosphorus: formData.phosphorus ? parseFloat(formData.phosphorus) : null,
        potassium: formData.potassium ? parseFloat(formData.potassium) : null,
        ph: formData.ph ? parseFloat(formData.ph) : null,
      };

      const res = await fetch("/api/recommendations/crop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setResult(data);

      // 2. Fetch Gemini AI Report
      if (data.recommended_crops && data.recommended_crops.length > 0) {
        getAgentReport(data.recommended_crops[0], "Standard NPK");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getAgentReport = async (crop, fertilizer) => {
    try {
      const res = await fetch("/api/agent/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ crop, fertilizer, location: location.cityName })
      });
      const data = await res.json();
      setAgentReport(data.report);
    } catch(err) {
      setAgentReport("Failed to load AI report.");
    }
  };

  return (
    <div className="container animate-fade-in">
      <h1 style={{textAlign: 'center', marginBottom: '2rem'}}>Crop Recommendation System</h1>
      
      <div className="grid">
        <div className="card">
          <h2>Soil Parameters</h2>
          <p style={{opacity: 0.8, marginBottom: '1.5rem'}}>Enter values or leave blank to infer from location ({location.cityName}).</p>
          <form onSubmit={handleRecommend}>
            <div className="form-group">
              <label>Nitrogen (N)</label>
              <input type="number" name="nitrogen" value={formData.nitrogen} onChange={handleChange} placeholder="e.g. 40" />
            </div>
            <div className="form-group">
              <label>Phosphorus (P)</label>
              <input type="number" name="phosphorus" value={formData.phosphorus} onChange={handleChange} placeholder="e.g. 40" />
            </div>
            <div className="form-group">
              <label>Potassium (K)</label>
              <input type="number" name="potassium" value={formData.potassium} onChange={handleChange} placeholder="e.g. 40" />
            </div>
            <div className="form-group">
              <label>pH Level</label>
              <input type="number" step="0.1" name="ph" value={formData.ph} onChange={handleChange} placeholder="e.g. 6.5" />
            </div>
            <button type="submit" className="btn btn-primary" style={{width: '100%'}} disabled={loading}>
              {loading ? "Analyzing..." : "Get Recommendation"}
            </button>
          </form>
        </div>

        <div className="delay-100">
          {result && (
            <div className="card animate-fade-in" style={{marginBottom: '2rem'}}>
              <h2 style={{color: 'var(--primary-color)'}}>Top Recommendations</h2>
              <ul style={{marginTop: '1rem', paddingLeft: '1.5rem', fontSize: '1.25rem'}}>
                {result.recommended_crops.map((c, i) => <li key={i}><strong>{c}</strong></li>)}
              </ul>
              <div style={{marginTop: '1.5rem', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px'}}>
                <p><strong>Inferred Stats base on Location:</strong></p>
                <p>Soil Type: {result.soil_inferred}</p>
                <p>N: {result.n_inferred}, P: {result.p_inferred}, K: {result.k_inferred}, pH: {result.ph_inferred}</p>
              </div>
            </div>
          )}

          {agentReport && (
            <div className="card animate-fade-in delay-200" style={{border: '2px solid var(--secondary-color)'}}>
              <h2 style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem'}}>
                <span style={{fontSize: '1.5rem'}}>✨</span> Gemini AI Insights
              </h2>
              <p style={{whiteSpace: 'pre-line', lineHeight: '1.8'}}>{agentReport}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
