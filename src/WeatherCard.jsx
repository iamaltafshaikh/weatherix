import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import SearchSection from "./components/SearchSection";
import CurrentWeatherCard from "./components/CurrentWeatherCard";
import HourlyForecast from "./components/HourlyForecast";
import FiveDayForecast from "./components/FiveDayForecast";
import LocationInfo from "./components/LocationInfo";
import WeatherDetails from "./components/WeatherDetails";
import Footer from "./components/Footer";
import Cities from "./components/Cities";
import HourlyForecastCards from "./components/HourlyForecastCards";
import WeatherAssistant from "./components/WeatherAssistant";

export default function WeatherCard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [forecast, setForecast] = useState([]);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [hourlyCards, setHourlyCards] =
  useState([]);

  const API_KEY = "6951e1481f4b1dbb7c0eefb22f820c03";

  const searchWeather = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      setError("");

      // Current Weather
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found");
        setWeather(null);
        setForecast([]);
        setHourlyForecast([]);
        return;
      }

      setWeather(data);

      // Forecast
      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );

      const forecastData = await forecastResponse.json();

      // 5-Day Forecast
      const dailyForecast = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      setForecast(dailyForecast.slice(0, 5));

      // Hourly Forecast
      const hourlyData = forecastData.list.slice(0, 8).map((item) => ({
        time: new Date(item.dt_txt).toLocaleTimeString([], {
          hour: "numeric",
        }),
        temp: Math.round(item.main.temp),
      }));

      setHourlyForecast(hourlyData);
      setHourlyCards(
       forecastData.list.slice(0, 12)
      );
    } catch {
      setError("Failed to fetch weather");
      setWeather(null);
      setForecast([]);
      setHourlyForecast([]);
    } finally {
      setLoading(false);
    }
  };

  const searchWeatherByCity = async (
  cityName
) => {
  setCity(cityName);

  try {
    setLoading(true);

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    setWeather(data);

    const forecastResponse =
      await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
      );

    const forecastData =
      await forecastResponse.json();

    const dailyForecast =
      forecastData.list.filter((item) =>
        item.dt_txt.includes(
          "12:00:00"
        )
      );

    setForecast(
      dailyForecast.slice(0, 5)
    );

    const hourlyData =
      forecastData.list
        .slice(0, 8)
        .map((item) => ({
          time: new Date(
            item.dt_txt
          ).toLocaleTimeString([], {
            hour: "numeric",
          }),
          temp: Math.round(
            item.main.temp
          ),
        }));

    setHourlyForecast(hourlyData);
    setHourlyCards(
     forecastData.list.slice(0, 12)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } finally {
    setLoading(false);
  }
};

  const getCurrentLocationWeather = () => {
  console.log("Location button clicked");

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      console.log("Location received:", position);

      try {
        setLoading(true);
        setError("");

        const { latitude, longitude } = position.coords;

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        console.log("Weather Data:", data);

        if (data.cod !== 200) {
          setError("Unable to fetch weather");
          return;
        }

        setWeather(data);

        const forecastResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        );

        const forecastData = await forecastResponse.json();

        console.log("Forecast Data:", forecastData);

        const dailyForecast = forecastData.list.filter((item) =>
          item.dt_txt.includes("12:00:00")
        );

        setForecast(dailyForecast.slice(0, 5));

        const hourlyData = forecastData.list.slice(0, 8).map((item) => ({
          time: new Date(item.dt_txt).toLocaleTimeString([], {
            hour: "numeric",
          }),
          temp: Math.round(item.main.temp),
        }));

        setHourlyForecast(hourlyData);
        setHourlyCards(
         forecastData.list.slice(0, 12)
        );
      } catch (error) {
        console.log("Catch Error:", error);
        setError("Unable to fetch location weather");
      } finally {
        setLoading(false);
      }
    },
    (error) => {
      console.log("Geolocation Error:", error);
      setError(error.message);
    }
  );
};
useEffect(() => {
  getCurrentLocationWeather();
}, []);
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />

      <main
      id="home"
      className="max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Section */}
          <div>
            <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 text-sm font-medium text-gray-600">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Live Weather Tracking
            </div>

            <h1 className="text-[56px] md:text-[82px] leading-[0.95] font-semibold tracking-tight mt-8">
              Simple.
              <br />
              Modern.
              <br />
              Weather.
            </h1>

            <p className="text-gray-500 text-lg leading-relaxed mt-8 max-w-xl">
              A beautifully designed weather platform that provides real-time
              forecasts, temperature updates, humidity, and atmospheric
              conditions.
            </p>

            <SearchSection
              city={city}
              setCity={setCity}
              searchWeather={searchWeather}
              getCurrentLocationWeather={getCurrentLocationWeather}
              loading={loading}
              error={error}
            />

            <LocationInfo weather={weather} />
          </div>

          {/* Right Section */}
          <CurrentWeatherCard weather={weather} />
          
        </div>

        {/* Hourly Graph */}
        <div id="forecast">
         <HourlyForecastCards
          forecast={hourlyCards}/>
         <HourlyForecast
          hourlyForecast={hourlyForecast}/>
        </div>
        <WeatherDetails weather={weather} />
        {/* 5 Day Forecast */}
        <FiveDayForecast forecast={forecast} />
        <div id="cities">
         <Cities
          searchWeatherByCity={searchWeatherByCity}/>
        </div>
        <div id="about">
         <Footer />
        </div>
        <WeatherAssistant weather={weather} hourlyCards={hourlyCards}/>
      </main>
      
    </div>
  );
}