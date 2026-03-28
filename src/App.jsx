import React, { useState } from "react";
import "./App.css";
import axios from "axios";
import { Oval } from "react-loader-spinner";

function App() {
  const [input, setInput] = useState("");
  const [weather, setWeather] = useState({
    loading: false,
    data: null,
    error: false,
  });

  // 📅 Date function (fixed)
  const toDate = () => {
    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December",
    ];
    const currentDate = new Date();
    return `${currentDate.getDate()} ${months[currentDate.getMonth()]}`;
  };

  // 🔍 Search function
  const search = (event) => {
    if (event.key === "Enter") {
      if (!input) return;

      setWeather({ loading: true, data: null, error: false });

      axios
        .get("https://api.openweathermap.org/data/2.5/weather", {
          params: {
            q: input,
            units: "metric",
            appid: "146ed19a25492bf471fb40f2a88b244d",
          },
        })
        .then((res) => {
          setWeather({
            loading: false,
            data: res.data,
            error: false,
          });
          setInput("");
        })
        .catch(() => {
          setWeather({
            loading: false,
            data: null,
            error: true,
          });
        });
    }
  };

  return (
    <div className="App">
      <div className="weather-app">
        <h2>🌤 Weather App</h2>

        {/* Input */}
        <div className="city-search">
          <input
            type="text"
            className="city"
            placeholder="Enter city name"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={search}
          />
        </div>

        {/* Loader */}
        {weather.loading && (
          <div className="loader">
            <Oval height={60} width={60} />
          </div>
        )}

        {/* Error */}
        {weather.error && (
          <div className="error-message">
            <span>❌ City not found</span>
          </div>
        )}

        {/* Weather Data */}
        {weather?.data && (
          <div className="weather-info">
            <div className="city-name">
              <h2>
                {weather.data.name},{" "}
                <span>{weather.data.sys.country}</span>
              </h2>
            </div>

            <div className="date">
              <span>{toDate()}</span>
            </div>

            <div className="icon-temp">
              <img
                src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
              <h1>{Math.round(weather.data.main.temp)}°C</h1>
            </div>

            <div className="des-wind">
              <p>
                {weather.data.weather[0].description.toUpperCase()}
              </p>
              <p>💨 Wind Speed: {weather.data.wind.speed} km/h</p>
              <p>💧 Humidity: {weather.data.main.humidity}%</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;