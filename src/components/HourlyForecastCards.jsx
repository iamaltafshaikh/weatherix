export default function HourlyForecastCards({
  forecast,
}) {
  if (!forecast.length) return null;

  return (
    <section className="mb-8">
      <div className="flex gap-4 overflow-x-auto pb-3">
        {forecast.map((item, index) => (
          <div
            key={index}
            className="min-w-[110px] bg-white border border-gray-200 rounded-3xl p-4 text-center shadow-sm"
          >
            <p className="text-sm text-gray-500">
              {new Date(item.dt_txt).toLocaleTimeString(
                [],
                {
                  hour: "numeric",
                }
              )}
            </p>

            <div className="text-3xl mt-3">
              {getWeatherIcon(
                item.weather[0].main,
                item.dt_txt
              )}
            </div>

            <p className="text-xl font-semibold mt-3">
              {Math.round(item.main.temp)}°
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function getWeatherIcon(
  condition,
  dateTime
) {
  const hour = new Date(
    dateTime
  ).getHours();

  const isNight =
    hour >= 19 || hour <= 5;

  if (condition === "Clear") {
    return isNight ? "🌙" : "☀️";
  }

  if (condition === "Clouds") {
    return isNight ? "☁️" : "⛅";
  }

  if (condition === "Rain") {
    return "🌧️";
  }

  if (condition === "Thunderstorm") {
    return "⛈️";
  }

  if (condition === "Snow") {
    return "❄️";
  }

  return "🌤️";
}