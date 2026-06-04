import {
  CloudSun,
  Wind,
  Droplets,
  Gauge,
} from "lucide-react";

export default function CurrentWeatherCard({ weather }) {
  return (
    <div className="relative flex justify-center">
      <div className="w-full max-w-md bg-black rounded-[40px] text-white p-8 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full"></div>

        <div className="relative z-10 flex items-start justify-between">
          <div>
            <p className="text-gray-400">
              Current Weather
            </p>

            <h2 className="text-[90px] leading-none font-semibold mt-4">
              {weather
                ? `${Math.round(weather.main.temp)}°`
                : "27°"}
            </h2>

            <p className="text-gray-300 mt-3 capitalize">
              {weather
                ? weather.weather[0].description
                : "Partly Cloudy"}
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-3xl backdrop-blur-xl">
            <CloudSun size={60} />
          </div>
        </div>

        <div className="border-t border-white/10 my-8"></div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-3xl p-4">
            <Wind size={22} />

            <h3 className="text-2xl font-semibold mt-5">
              {weather ? weather.wind.speed : 12}
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              km/h
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-4">
            <Droplets size={22} />

            <h3 className="text-2xl font-semibold mt-5">
              {weather
                ? `${weather.main.humidity}%`
                : "74%"}
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              Humidity
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-4">
            <Gauge size={22} />

            <h3 className="text-2xl font-semibold mt-5">
              {weather
                ? weather.main.pressure
                : 1012}
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              Pressure
            </p>
          </div>
        </div>

        <div className="mt-8 bg-white text-black rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">
                Feels Like
              </p>

              <h3 className="text-3xl font-semibold mt-1">
                {weather
                  ? `${Math.round(
                      weather.main.feels_like
                    )}°`
                  : "31°"}
              </h3>
            </div>

            <CloudSun size={36} />
          </div>
        </div>
      </div>
    </div>
  );
}