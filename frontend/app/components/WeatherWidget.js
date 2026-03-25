"use client";

import { useState, useEffect } from "react";

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locationName, setLocationName] = useState("Locating...");

  useEffect(() => {
    // Attempting to get user location
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeather(latitude, longitude);
        },
        (error) => {
          console.warn("Geolocation denied/failed. Using New Delhi as default.");
          fetchWeather(28.6139, 77.2090, true); // Default to New Delhi with fallback flag
        }
      );
    } else {
      fetchWeather(28.6139, 77.2090, true);
    }
  }, []);

  const fetchWeather = async (lat, lon, isDummy = false) => {
    try {
      if (isDummy) {
        console.log(`📡 [Weather API] Using fallback/dummy lat-long (${lat}, ${lon}) due to location denial/unavailability.`);
      } else {
        console.log(`📡 [Weather API] Fetching live weather for user coordinates (${lat}, ${lon}).`);
      }

      // 1. Fetch Location Name using free reverse geocoding API
      let city = isDummy ? "New Delhi (Default)" : "Your Location";
      try {
        const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        const geoData = await geoRes.json();
        if (geoData.city || geoData.locality) {
          city = geoData.city || geoData.locality;
        }
      } catch (err) {
        console.warn("Could not fetch city name reverse geocoding");
      }
      setLocationName(city);

      // 2. Fetch Open-Meteo free API
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`);
      const data = await res.json();
      setWeather(data);
    } catch (error) {
      console.error("Failed to fetch weather.", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{textAlign: 'center', padding: '1rem'}}>Loading Weather via Satellite...</div>;
  if (!weather || !weather.daily) return <div style={{textAlign: 'center', padding: '1rem', color: '#ef4444'}}>Weather data unavailable.</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ marginBottom: '0.5rem' }}>
        <p style={{ margin: 0, fontWeight: 600, color: 'var(--primary-color)' }}>📍 {locationName}</p>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Powered by Open-Meteo API</p>
      </div>
      
      <div style={{ flexGrow: 1, overflowY: 'auto', paddingRight: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }} className="tickerScroll">
        {weather.daily.time.slice(0, 5).map((date, index) => (
          <div key={index} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: '0.75rem 1rem',
            background: 'var(--bg-color)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--glass-border)',
            fontSize: '0.9rem'
          }}>
            <div style={{ fontWeight: 500 }}>
              {new Date(date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <span style={{ color: '#ef4444' }}>H: {weather.daily.temperature_2m_max[index]}°</span>
              <span style={{ color: '#3b82f6' }}>L: {weather.daily.temperature_2m_min[index]}°</span>
              <span style={{ width: '45px', textAlign: 'right' }}>💧 {weather.daily.precipitation_sum[index]}mm</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
