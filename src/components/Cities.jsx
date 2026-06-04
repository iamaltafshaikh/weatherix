import { useEffect, useState } from "react";

export default function Cities({
  searchWeatherByCity,
}) {
  const [citiesWeather, setCitiesWeather] =
    useState([]);

  const API_KEY =
    "6951e1481f4b1dbb7c0eefb22f820c03";

  const Cities = [
    "Mumbai",
    "Nashik",
    "Kolhapur",
    "Satara",
    "Nagpur",
    "Aurangabad",
  ];

  useEffect(() => {
    const fetchCitiesWeather = async () => {
      try {
        const results = await Promise.all(
          Cities.map(async (city) => {
            const response = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );

            return response.json();
          })
        );

        setCitiesWeather(results);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCitiesWeather();
  }, []);

  return (
    <section
      id="cities"
      className="mt-20"
    >
      <h2 className="text-4xl font-semibold mb-8">
        Nearby Cities
      </h2>

      <div className="grid md:grid-cols-3 gap-5">
        {citiesWeather.map((city) => (
          <div
            key={city.id}
            className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">
              {city.name}
            </h3>

            <p className="text-5xl mt-4">
              {Math.round(city.main.temp)}°
            </p>

            <p className="text-gray-500 mt-2">
              {city.weather[0].main}
            </p>

            <button
              onClick={() =>
                searchWeatherByCity(
                  city.name
                )
              }
              className="mt-5 bg-black text-white px-4 py-2 rounded-xl"
            >
              View Forecast
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}