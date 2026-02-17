import React, { useState, useEffect } from 'react';
import './App.css';
import { fetchCurrentWeather, fetchForecast, fetchAirQuality } from './api/weather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import WeatherDetails from './components/WeatherDetails';
import History from './components/History';
import AirQuality from './components/AirQuality';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [units, setUnits] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('current');

  const handleSearch = async (searchCity) => {
    setLoading(true);
    setError(null);
    setCity(searchCity);
    try {
      // Fetch weather first to get coordinates
      const weatherData = await fetchCurrentWeather(searchCity, units);
      setWeather(weatherData);

      // Then fetch forecast and air quality in parallel using coords
      const [forecastData, aqiData] = await Promise.all([
        fetchForecast(searchCity, units),
        fetchAirQuality(weatherData.coord.lat, weatherData.coord.lon)
      ]);

      setForecast(forecastData);
      setAirQuality(aqiData);
    } catch (err) {
      setError('City not found or API error. Please try again.');
      setWeather(null);
      setForecast(null);
      setAirQuality(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleUnits = () => {
    const newUnits = units === 'metric' ? 'imperial' : 'metric';
    setUnits(newUnits);
    if (city) {
      handleSearch(city); // Refresh data with new units
    }
  };

  const handleBack = () => {
    setWeather(null);
    setForecast(null);
    setAirQuality(null);
    setCity('');
    setActiveTab('current');
  };

  return (
    <div className="app-container">
      <div className="glass-card flex-between" style={{ padding: '10px 20px', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Weather Forecast</h1>
        <button className="glass-btn" onClick={toggleUnits} style={{ fontSize: '0.9rem' }}>
          {units === 'metric' ? '°F' : '°C'}
        </button>
      </div>

      {!weather && !loading && (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <h2>Enter a city to get started</h2>
          <SearchBar onSearch={handleSearch} />
          {error && <div className="glass-card" style={{ color: '#ff6b6b', marginTop: '20px' }}>{error}</div>}
        </div>
      )}

      {loading && <div className="loading-spinner"></div>}

      {weather && !loading && (
        <>
          <SearchBar onSearch={handleSearch} />

          <div className="flex-center" style={{ gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            {['current', 'forecast', 'details', 'air quality', 'history'].map((tab) => (
              <button
                key={tab}
                className={`glass-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
                style={{ textTransform: 'capitalize' }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="weather-content" style={{ animation: 'fadeIn 0.5s ease' }}>
            {activeTab === 'current' && <CurrentWeather data={weather} units={units} />}
            {activeTab === 'forecast' && <Forecast data={forecast} units={units} />}
            {activeTab === 'details' && <WeatherDetails data={weather} units={units} />}
            {activeTab === 'air quality' && <AirQuality data={airQuality} />}
            {activeTab === 'history' && <History lat={weather.coord.lat} lon={weather.coord.lon} units={units} />}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
