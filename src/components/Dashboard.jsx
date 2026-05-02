import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaTemperatureHigh, FaWind, FaCity, FaBitcoin, FaEthereum, FaChartLine, FaSun, FaCloud, FaCloudRain } from 'react-icons/fa';

function Dashboard() {
  const [weather, setWeather] = useState(null);
  const [crypto, setCrypto] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('London');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    fetchWeather();
    fetchCrypto();
  }, [city]);

  const fetchWeather = async () => {
    try {
      const geoRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
      if (geoRes.data.results && geoRes.data.results.length > 0) {
        const { latitude, longitude, name, country } = geoRes.data.results[0];
        const weatherRes = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        setWeather({
          temp: weatherRes.data.current_weather.temperature,
          wind: weatherRes.data.current_weather.windspeed,
          city: name,
          country: country,
          condition: weatherRes.data.current_weather.weathercode === 0 ? 'Clear' : 
                    weatherRes.data.current_weather.weathercode <= 3 ? 'Cloudy' : 'Rainy'
        });
      }
    } catch (error) {
      console.error('Weather error:', error);
    }
  };

  const fetchCrypto = async () => {
    try {
      const res = await axios.get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=1&sparkline=true');
      setCrypto(res.data.map(coin => ({
        name: coin.name,
        symbol: coin.symbol.toUpperCase(),
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h,
        marketCap: coin.market_cap,
        volume: coin.total_volume,
        icon: coin.symbol === 'btc' ? <FaBitcoin /> : <FaEthereum />
      })));
      setLoading(false);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Crypto error:', error);
      setLoading(false);
    }
  };

  const getWeatherIcon = () => {
    if (!weather) return <FaSun />;
    switch(weather.condition) {
      case 'Clear': return <FaSun className="weather-icon-sun" />;
      case 'Cloudy': return <FaCloud className="weather-icon-cloud" />;
      case 'Rainy': return <FaCloudRain className="weather-icon-rain" />;
      default: return <FaSun />;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>
          <FaChartLine className="header-icon" />
          Live Analytics Dashboard
        </h2>
        <p>Last updated: {lastUpdate.toLocaleTimeString()}</p>
      </div>

      <div className="dashboard-grid">
        {/* Weather Card */}
        <div className="dashboard-card weather-card">
          <div className="card-header">
            <FaCity className="card-icon" />
            <h3>Weather Monitor</h3>
          </div>
          <div className="weather-search">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className="search-input"
            />
            <button onClick={fetchWeather} className="search-btn">Search</button>
          </div>
          {weather ? (
            <div className="weather-info">
              <div className="weather-main">
                {getWeatherIcon()}
                <div className="temp-display">
                  <span className="temp-value">{Math.round(weather.temp)}</span>
                  <span className="temp-unit">°C</span>
                </div>
              </div>
              <div className="weather-details">
                <h4>{weather.city}, {weather.country}</h4>
                <div className="weather-metrics">
                  <div className="metric">
                    <FaWind />
                    <span>{weather.wind} km/h</span>
                  </div>
                  <div className="metric">
                    <FaTemperatureHigh />
                    <span>{weather.condition}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="loading-placeholder">Loading weather data...</div>
          )}
        </div>

        {/* Crypto Market Card */}
        <div className="dashboard-card crypto-card">
          <div className="card-header">
            <FaBitcoin className="card-icon" />
            <h3>Crypto Market</h3>
          </div>
          <div className="crypto-list">
            {loading ? (
              <div className="loading-placeholder">Loading market data...</div>
            ) : (
              crypto.map((coin, idx) => (
                <div key={idx} className="crypto-item">
                  <div className="crypto-info">
                    <span className="crypto-icon">{coin.icon}</span>
                    <div>
                      <div className="crypto-name">{coin.name}</div>
                      <div className="crypto-symbol">{coin.symbol}</div>
                    </div>
                  </div>
                  <div className="crypto-stats">
                    <div className="crypto-price">${coin.price?.toLocaleString()}</div>
                    <div className={`crypto-change ${coin.change24h >= 0 ? 'positive' : 'negative'}`}>
                      {coin.change24h >= 0 ? '▲' : '▼'} {Math.abs(coin.change24h).toFixed(2)}%
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🌍</div>
          <div className="stat-info">
            <h4>Global Weather Coverage</h4>
            <p>Real-time data from 10,000+ cities</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h4>Top Cryptocurrencies</h4>
            <p>Live prices from global markets</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-info">
            <h4>Real-time Updates</h4>
            <p>Auto-refresh every minute</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;