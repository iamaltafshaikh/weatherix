export default function FiveDayForecast({
  forecast,
}) {
  if (!forecast.length) return null;
const getWeatherIcon = (condition) => {
  switch (condition) {
    case "Clear":
      return "☀️";
    case "Clouds":
      return "☁️";
    case "Rain":
      return "🌧️";
    case "Snow":
      return "❄️";
    case "Thunderstorm":
      return "⛈️";
    default:
      return "🌤️";
  }
};
  return (
    <section className="mt-20">
      <h2 className="text-4xl font-semibold mb-8">
        5-Day Forecast
      </h2>

      <div className="grid md:grid-cols-5 gap-5">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg">
              {new Date(day.dt_txt).toLocaleDateString(
                "en-US",
                {
                  weekday: "short",
                }
              )}
            </h3>

            <div className="text-5xl mt-4">
  {getWeatherIcon(day.weather[0].main)}
</div>

            <p className="text-3xl font-semibold mt-4">
              {Math.round(day.main.temp)}°
            </p>

            <p className="text-gray-500 mt-3 capitalize">
              {day.weather[0].description}
            </p>

            <p className="text-sm text-gray-400 mt-2">
              Humidity {day.main.humidity}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}