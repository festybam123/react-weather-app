import React, { useState } from 'react';

const API_KEY = '057606784a3e4d9d2d2d828a0f792870';

function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function getWeather() {
    if (!city.trim()) {
      setError('Please enter a city');
      setWeather(null);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (res.ok) {
        setWeather(data);
        setError('');
      } else {
        setWeather(null);
        setError(data.message || 'City not found');
      }
    } catch (e) {
      setWeather(null);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="weather">
      <h1>Weather Dashboard</h1>

      <div style={{ marginBottom: 12 }}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          aria-label="city-input"
        />
        <button onClick={getWeather} disabled={loading} style={{ marginLeft: 8 }}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div id="weather">
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {weather && (
          <div>
            <h2>{weather.name}</h2>
            <p>{weather.weather?.[0]?.description}</p>
            <p>Temperature: {weather.main?.temp}°C</p>
            <p>Humidity: {weather.main?.humidity}%</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;