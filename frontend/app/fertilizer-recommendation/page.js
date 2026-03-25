"use client";

import { useState, useEffect } from "react";

export default function FertilizerRecommendation() {
  const [formData, setFormData] = useState({
    nitrogen: "", phosphorus: "", potassium: ""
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
      const payload = {
        lat: location.lat,
        lon: location.lon,
        nitrogen: formData.nitrogen ? parseFloat(formData.nitrogen) : null,
        phosphorus: formData.phosphorus ? parseFloat(formData.phosphorus) : null,
        potassium: formData.potassium ? parseFloat(formData.potassium) : null,
      };

      const res = await fetch("/api/recommendations/fertilizer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setResult(data);

      if (data.recommended_fertilizer) {
        getAgentReport("Current Crop", data.recommended_fertilizer);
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
      <h1 style={{textAlign: 'center', marginBottom: '2rem'}}>Fertilizer Recommendation System</h1>
      
      <div className="grid">
        <div className="card">
          <h2>Soil Nutrient Levels</h2>
          <p style={{opacity: 0.8, marginBottom: '1.5rem'}}>Leave blank to infer from location data.</p>
          <form onSubmit={handleRecommend}>
            <div className="form-group">
              <label>Nitrogen (N)</label>
              <input type="number" name="nitrogen" value={formData.nitrogen} onChange={handleChange} placeholder="e.g. 20" />
            </div>
            <div className="form-group">
              <label>Phosphorus (P)</label>
              <input type="number" name="phosphorus" value={formData.phosphorus} onChange={handleChange} placeholder="e.g. 30" />
            </div>
            <div className="form-group">
              <label>Potassium (K)</label>
              <input type="number" name="potassium" value={formData.potassium} onChange={handleChange} placeholder="e.g. 20" />
            </div>
            <button type="submit" className="btn btn-secondary" style={{width: '100%', borderColor: 'var(--secondary-color)', color: 'var(--secondary-color)'}} disabled={loading}>
              {loading ? "Calculating..." : "Get Strategy"}
            </button>
          </form>
        </div>

        <div className="delay-100">
          {result && (
            <div className="card animate-fade-in" style={{marginBottom: '2rem', borderLeft: '4px solid var(--secondary-color)'}}>
              <h2>Optimized Fertilizer</h2>
              <div style={{marginTop: '1rem', padding: '1.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', textAlign: 'center'}}>
                <span style={{fontSize: '2rem', fontWeight: 800, color: 'var(--secondary-color)'}}>{result.recommended_fertilizer}</span>
              </div>
              <p style={{marginTop: '1.5rem'}}><strong>Advice:</strong> {result.advice}</p>
            </div>
          )}

          {agentReport && (
            <div className="card animate-fade-in delay-200" style={{border: '2px solid var(--primary-color)'}}>
              <h2 style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem'}}>
                <span style={{fontSize: '1.5rem'}}>✨</span> Cost-Saving Guide
              </h2>
              <p style={{whiteSpace: 'pre-line', lineHeight: '1.8'}}>{agentReport}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
