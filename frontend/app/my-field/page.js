"use client";

import { useState } from "react";

export default function MyField() {
  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph: "6.5",
    temperature: "",
    humidity: "",
    rainfall: ""
  });

  // Agent context fields
  const [agentLocation, setAgentLocation] = useState("");
  const [agentLanguage, setAgentLanguage] = useState("English");
  const [agentNote, setAgentNote] = useState("");

  const [loadingWeather, setLoadingWeather] = useState(false);
  const [loadingRec, setLoadingRec] = useState(false);
  const [loadingAgent, setLoadingAgent] = useState(false);
  
  const [recommendation, setRecommendation] = useState(null);
  const [agentReport, setAgentReport] = useState(null);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchWeatherAndEnv = () => {
    setLoadingWeather(true);
    setError("");
    
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // First fetch city name to pre-fill the location field
            try {
              const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
              const geoData = await geoRes.json();
              if (geoData.principalSubdivision || geoData.city) {
                setAgentLocation(`${geoData.city || geoData.locality}, ${geoData.principalSubdivision}`);
              } else {
                setAgentLocation(geoData.countryName || "Unknown");
              }
            } catch (e) {
              console.warn("Could not fetch location name");
            }

            // Fetch temp, humidity, rainfall
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation&timezone=auto`);
            const data = await res.json();
            
            if (data && data.current) {
              setFormData(prev => ({
                ...prev,
                temperature: data.current.temperature_2m.toString(),
                humidity: data.current.relative_humidity_2m.toString(),
                rainfall: (data.current.precipitation > 0 ? data.current.precipitation * 10 : 80).toString() // Estimate rainfall or fallback to avg
              }));
            }
          } catch (err) {
            setError("Failed to fetch weather data.");
          } finally {
            setLoadingWeather(false);
          }
        },
        (err) => {
          setError("Location access denied. Please enter environmental values manually.");
          setLoadingWeather(false);
        }
      );
    } else {
      setError("Geolocation not supported by your browser.");
      setLoadingWeather(false);
    }
  };

  const getInformation = async () => {
    if (!formData.nitrogen || !formData.phosphorus || !formData.potassium) {
      setError("Nitrogen, Phosphorus, and Potassium are mandatory.");
      return;
    }
    setLoadingRec(true);
    setError("");
    setRecommendation(null);
    setAgentReport(null);

    try {
      const payload = {
        nitrogen: parseFloat(formData.nitrogen),
        phosphorus: parseFloat(formData.phosphorus),
        potassium: parseFloat(formData.potassium),
        ph: parseFloat(formData.ph || "6.5"),
        temperature: parseFloat(formData.temperature || "25"),
        humidity: parseFloat(formData.humidity || "60"),
        rainfall: parseFloat(formData.rainfall || "100")
      };

      const res = await fetch("http://localhost:8000/api/recommendations/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed to fetch recommendation");
      
      setRecommendation(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingRec(false);
    }
  };

  const getDetailedExplanation = async () => {
    if (!recommendation) return;
    if (!agentLocation) {
      setError("Please provide a location for the AI to give accurate localized advice.");
      return;
    }
    setLoadingAgent(true);
    setError("");

    try {
      const payload = {
        crop: recommendation.crop_recommendation.recommended_crop,
        top_crops: recommendation.crop_recommendation.top_3,
        fertilizers: recommendation.fertilizer_recommendation.fertilizers,
        location: agentLocation,
        language: agentLanguage,
        user_note: agentNote
      };

      const res = await fetch("http://localhost:8000/api/agent/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed to generate report");
      
      setAgentReport(data.report);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingAgent(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '80vh', paddingBottom: '4rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '800px', marginTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ fontSize: '2.2rem', margin: 0, fontWeight: 800 }}>Understand My Field</h1>
          <button 
            className="btn btn-secondary" 
            onClick={fetchWeatherAndEnv}
            disabled={loadingWeather}
            style={{ padding: '0.6rem 1.2rem', fontSize: '0.95rem' }}
          >
            {loadingWeather ? "Fetching..." : "📡 Auto-fill via GPS"}
          </button>
        </div>

        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.05rem' }}>
          Enter your soil nutrient levels to receive an AI-powered crop & fertilizer analysis.
        </p>

        {error && <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>{error}</div>}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Nitrogen (N) *</label>
            <input type="number" name="nitrogen" value={formData.nitrogen} onChange={handleInputChange} placeholder="e.g. 90" required />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Phosphorus (P) *</label>
            <input type="number" name="phosphorus" value={formData.phosphorus} onChange={handleInputChange} placeholder="e.g. 42" required />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Potassium (K) *</label>
            <input type="number" name="potassium" value={formData.potassium} onChange={handleInputChange} placeholder="e.g. 43" required />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>pH Level</label>
            <input type="number" step="0.1" name="ph" value={formData.ph} onChange={handleInputChange} placeholder="e.g. 6.5" />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Temperature (°C)</label>
            <input type="number" step="0.1" name="temperature" value={formData.temperature} onChange={handleInputChange} placeholder="Auto-fetched" />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Humidity (%)</label>
            <input type="number" step="0.1" name="humidity" value={formData.humidity} onChange={handleInputChange} placeholder="Auto-fetched" />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Rainfall (mm)</label>
            <input type="number" step="0.1" name="rainfall" value={formData.rainfall} onChange={handleInputChange} placeholder="Auto-fetched" />
          </div>
        </div>

        <button 
          className="btn btn-primary" 
          onClick={getInformation} 
          disabled={loadingRec} 
          style={{ width: '100%', marginBottom: '1rem', padding: '1rem', fontSize: '1.1rem' }}
        >
          {loadingRec ? "Computing Analysis..." : "Get Agrisense Report"}
        </button>

        {/* RESULTS SECTION */}
        {recommendation && (
          <div className="animate-fade-in" style={{ marginTop: '2.5rem', paddingTop: '2.5rem', borderTop: '2px dashed var(--border-color)' }}>
            
            {/* 1. Crop Recommendations */}
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-color)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>🌱</span> Primary Recommendation: <span style={{ textTransform: 'capitalize' }}>{recommendation.crop_recommendation.recommended_crop}</span>
              </h2>
              
              <div style={{ background: 'var(--bg-color)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 600 }}>Profitable Alternatives</h3>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {recommendation.crop_recommendation.top_3.map((rec, idx) => (
                    <div key={idx} style={{ padding: '0.5rem 1rem', background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '100px', fontSize: '0.9rem' }}>
                      <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>{rec.crop}</span> 
                      <span style={{ color: 'var(--text-muted)', marginLeft: '6px' }}>({(rec.confidence * 100).toFixed(1)}% match)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Fertilizer Strategy */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 600 }}>Fertilizer Strategy</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '1.2rem', color: 'var(--text-color)' }}>
                {recommendation.fertilizer_recommendation.fertilizers.map((fert, idx) => (
                  <li key={idx}>
                    <strong style={{ color: 'var(--secondary-color)' }}>{fert}</strong> — <span style={{ color: 'var(--text-muted)' }}>{recommendation.fertilizer_recommendation.reasons[idx]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Cost Optimization */}
            <div style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2.5rem', border: '1px solid var(--primary-color)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-color)', fontWeight: 700 }}>Cost Optimization</h3>
              <p style={{ fontWeight: 600, marginBottom: '1rem' }}>Estimated Savings: <span style={{ color: 'var(--text-color)' }}>{recommendation.cost_optimization.estimated_savings}</span></p>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-color)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {recommendation.cost_optimization.tips.map((tip, idx) => <li key={idx}>{tip}</li>)}
              </ul>
            </div>

            {/* AI EXPERT CONSULTATION */}
            <div style={{ background: 'var(--bg-color)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>🤖</span> Consult Agrisense AI
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Get a personalized, multi-lingual action plan from our Gemini AI agent based on this analysis.</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Location *</label>
                  <input type="text" value={agentLocation} onChange={e => setAgentLocation(e.target.value)} placeholder="e.g. Maharashtra" required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Language</label>
                  <select value={agentLanguage} onChange={e => setAgentLanguage(e.target.value)}>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                    <option value="Marathi">Marathi (मराठी)</option>
                    <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                    <option value="Punjabi">Punjabi (ਪੰਜਾਬੀ)</option>
                    <option value="Tamil">Tamil (தமிழ்)</option>
                    <option value="Telugu">Telugu (తెలుగు)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Farmer Note (Optional)</label>
                <textarea 
                  value={agentNote} 
                  onChange={e => setAgentNote(e.target.value)} 
                  placeholder="e.g. Earlier I grew sugarcane, now I want to maximize profit with less water..." 
                  rows={3} 
                  style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', fontSize: '1rem', fontFamily: 'inherit', resize: 'vertical' }}
                />
              </div>

              <button 
                className="btn btn-secondary" 
                onClick={getDetailedExplanation} 
                disabled={loadingAgent} 
                style={{ width: '100%', borderColor: 'var(--primary-color)', color: 'var(--primary-color)', background: 'var(--card-bg)' }}
              >
                {loadingAgent ? "Generating Expert Report..." : "Generate AI Action Plan"}
              </button>

              {agentReport && (
                <div className="animate-fade-in" style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--card-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-color)' }}>
                  <div style={{ whiteSpace: 'pre-line', lineHeight: '1.7', fontSize: '1.05rem' }}>
                    {agentReport}
                  </div>
                </div>
              )}
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
