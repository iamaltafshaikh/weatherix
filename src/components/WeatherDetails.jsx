import {
  Sunrise,
  Sunset,
  Eye,
  Thermometer,
  Cloud,
  Wind,
} from "lucide-react";

export default function WeatherDetails({ weather }) {
  if (!weather) return null;

  const sunrise = new Date(
    weather.sys.sunrise * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const sunset = new Date(
    weather.sys.sunset * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const cards = [
    {
      title: "Sunrise",
      value: sunrise,
      icon: <Sunrise size={24} />,
    },
    {
      title: "Sunset",
      value: sunset,
      icon: <Sunset size={24} />,
    },
    {
      title: "Visibility",
      value: `${weather.visibility / 1000} km`,
      icon: <Eye size={24} />,
    },
    {
      title: "Feels Like",
      value: `${Math.round(
        weather.main.feels_like
      )}°C`,
      icon: <Thermometer size={24} />,
    },
    {
      title: "Cloud Cover",
      value: `${weather.clouds.all}%`,
      icon: <Cloud size={24} />,
    },
    {
      title: "Wind Speed",
      value: `${weather.wind.speed} km/h`,
      icon: <Wind size={24} />,
    },
  ];

  return (
    <section className="mt-20">
      <h2 className="text-4xl font-semibold mb-8">
        Weather Details
      </h2>

      <div className="grid md:grid-cols-3 gap-5">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              {card.icon}
            </div>

            <h3 className="text-gray-500 mt-4">
              {card.title}
            </h3>

            <p className="text-2xl font-semibold mt-2">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}