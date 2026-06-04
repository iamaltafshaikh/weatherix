export default function WeatherInsights({
  weather,
}) {
  if (!weather) return null;

  return (
    <section className="mt-10">
      <h2 className="text-4xl font-semibold mb-8">
        Weather Insights
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-gray-200">
          {weather.main.temp > 35 ? (
            <p>
              ☀️ High temperature today. Stay hydrated.
            </p>
          ) : (
            <p>🌤 Pleasant weather conditions.</p>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-200">
          {weather.wind.speed > 15 ? (
            <p>🌬 Strong winds expected.</p>
          ) : (
            <p>🍃 Wind conditions are mild.</p>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-200">
          {weather.main.humidity > 70 ? (
            <p>💧 High humidity today.</p>
          ) : (
            <p>💧 Comfortable humidity levels.</p>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-200">
          {weather.weather[0].main === "Rain" ? (
            <p>☔ Carry an umbrella.</p>
          ) : (
            <p>🏃 Great weather for outdoor activities.</p>
          )}
        </div>
      </div>
    </section>
  );
}