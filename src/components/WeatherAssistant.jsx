import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function WeatherAssistant({
  weather,
  hourlyCards,
}) {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("");

  if (!weather) return null;

  const getForecastHour = (targetHour) => {
    if (!hourlyCards?.length) return null;

    return hourlyCards.find((item) => {
      const hour = new Date(
        item.dt_txt
      ).getHours();

      return (
        Math.abs(hour - targetHour) <= 1
      );
    });
  };

  const handleQuestion = (type) => {
    let response = "";

    switch (type) {
      case "rain":
        response =
          weather.weather[0].main ===
            "Rain" ||
          weather.weather[0].main ===
            "Drizzle"
            ? "☔ Yes, rain is expected. Carry an umbrella."
            : "🌤 No rain is expected today.";
        break;

      case "umbrella":
        response =
          weather.weather[0].main ===
            "Rain" ||
          weather.weather[0].main ===
            "Drizzle"
            ? "☂ Yes, carrying an umbrella is recommended."
            : "✅ You probably won't need an umbrella.";
        break;

      case "humidity":
        response = `💧 Current humidity is ${weather.main.humidity}%.`;
        break;

      case "wind":
        response = `🌬 Current wind speed is ${weather.wind.speed} km/h.`;
        break;

      case "outdoor":
        response =
          weather.weather[0].main ===
            "Clear" ||
          weather.weather[0].main ===
            "Clouds"
            ? "🏃 Great weather for outdoor activities."
            : "⚠ Outdoor activities may be affected by weather conditions.";
        break;

      case "9am": {
        const forecast =
          getForecastHour(9);

        response = forecast
          ? `🌤 Around 9 AM, temperature will be ${Math.round(
              forecast.main.temp
            )}°C with ${
              forecast.weather[0]
                .description
            }.`
          : "Forecast unavailable.";
        break;
      }

      case "12pm": {
        const forecast =
          getForecastHour(12);

        response = forecast
          ? `☀ Around 12 PM, temperature will be ${Math.round(
              forecast.main.temp
            )}°C with ${
              forecast.weather[0]
                .description
            }.`
          : "Forecast unavailable.";
        break;
      }

      case "evening": {
        const forecast =
          getForecastHour(18);

        response = forecast
          ? `🌇 In the evening, temperature will be around ${Math.round(
              forecast.main.temp
            )}°C with ${
              forecast.weather[0]
                .description
            }.`
          : "Forecast unavailable.";
        break;
      }

      case "night": {
        const forecast =
          getForecastHour(21);

        response = forecast
          ? `🌙 Tonight, temperature will be around ${Math.round(
              forecast.main.temp
            )}°C with ${
              forecast.weather[0]
                .description
            }.`
          : "Forecast unavailable.";
        break;
      }

      default:
        response =
          "Please select a question.";
    }

    setAnswer(response);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="fixed bottom-6 right-6 z-50 bg-black text-white p-4 rounded-full shadow-lg hover:scale-105 transition"
      >
        {open ? (
          <X size={24} />
        ) : (
          <MessageCircle size={24} />
        )}
      </button>

      {/* Assistant Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-96 bg-white border border-gray-200 rounded-3xl shadow-2xl p-5 z-50">
          <h2 className="text-xl font-semibold mb-4">
            Weather Assistant
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() =>
                handleQuestion("rain")
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              ☔ Rain Today?
            </button>

            <button
              onClick={() =>
                handleQuestion("umbrella")
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              ☂ Need Umbrella?
            </button>

            <button
              onClick={() =>
                handleQuestion("9am")
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              🌤 9 AM Weather?
            </button>

            <button
              onClick={() =>
                handleQuestion("12pm")
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              ☀ 12 PM Weather?
            </button>

            <button
              onClick={() =>
                handleQuestion(
                  "evening"
                )
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              🌇 Evening?
            </button>

            <button
              onClick={() =>
                handleQuestion(
                  "night"
                )
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              🌙 Tonight?
            </button>

            <button
              onClick={() =>
                handleQuestion(
                  "outdoor"
                )
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              🏃 Outdoor?
            </button>

            <button
              onClick={() =>
                handleQuestion("wind")
              }
              className="bg-gray-100 rounded-xl p-3 text-sm hover:bg-gray-200"
            >
              🌬 Wind?
            </button>
          </div>

          {answer && (
            <div className="mt-5 p-4 bg-gray-50 rounded-2xl border">
              {answer}
            </div>
          )}
        </div>
      )}
    </>
  );
}
// import { useState } from "react";
// import { MessageCircle, X } from "lucide-react";

// export default function WeatherAssistant({
//   weather,
// }) {
//   const [open, setOpen] = useState(false);
//   const [answer, setAnswer] = useState("");

//   const handleQuestion = (question) => {
//     if (!weather) return;

//     switch (question) {
//       case "rain":
//         if (
//           weather.weather[0].main === "Rain" ||
//           weather.weather[0].main === "Drizzle"
//         ) {
//           setAnswer(
//             "Yes, rain is expected. Carry an umbrella."
//           );
//         } else {
//           setAnswer(
//             "No rain is expected right now."
//           );
//         }
//         break;

//       case "umbrella":
//         if (
//           weather.weather[0].main === "Rain" ||
//           weather.weather[0].main === "Drizzle"
//         ) {
//           setAnswer(
//             "Yes, carrying an umbrella is recommended."
//           );
//         } else {
//           setAnswer(
//             "You probably won't need an umbrella."
//           );
//         }
//         break;

//       case "outdoor":
//         if (
//           weather.weather[0].main === "Clear" ||
//           weather.weather[0].main === "Clouds"
//         ) {
//           setAnswer(
//             "Great weather for outdoor activities."
//           );
//         } else {
//           setAnswer(
//             "Outdoor activities may be affected by weather conditions."
//           );
//         }
//         break;

//       case "humidity":
//         setAnswer(
//           `Current humidity is ${weather.main.humidity}%.`
//         );
//         break;

//       case "wind":
//         setAnswer(
//           `Current wind speed is ${weather.wind.speed} km/h.`
//         );
//         break;

//       default:
//         setAnswer("Please select a question.");
//     }
//   };

//   return (
//     <>
//       {/* Floating Button */}
//       <button
//         onClick={() => setOpen(!open)}
//         className="fixed bottom-6 right-6 z-50 bg-black text-white p-4 rounded-full shadow-lg hover:scale-105 transition"
//       >
//         {open ? (
//           <X size={24} />
//         ) : (
//           <MessageCircle size={24} />
//         )}
//       </button>

//       {/* Assistant Window */}
//       {open && (
//         <div className="fixed bottom-24 right-6 w-80 bg-white border border-gray-200 rounded-3xl shadow-xl p-5 z-50">
//           <h2 className="text-xl font-semibold mb-4">
//             Weather Assistant
//           </h2>

//           <div className="flex flex-wrap gap-2">
//             <button
//               onClick={() =>
//                 handleQuestion("rain")
//               }
//               className="px-3 py-2 bg-gray-100 rounded-xl text-sm"
//             >
//               ☔ Rain Today?
//             </button>

//             <button
//               onClick={() =>
//                 handleQuestion("umbrella")
//               }
//               className="px-3 py-2 bg-gray-100 rounded-xl text-sm"
//             >
//               ☂ Umbrella?
//             </button>

//             <button
//               onClick={() =>
//                 handleQuestion("outdoor")
//               }
//               className="px-3 py-2 bg-gray-100 rounded-xl text-sm"
//             >
//               🏃 Outdoor?
//             </button>

//             <button
//               onClick={() =>
//                 handleQuestion("humidity")
//               }
//               className="px-3 py-2 bg-gray-100 rounded-xl text-sm"
//             >
//               💧 Humidity?
//             </button>

//             <button
//               onClick={() =>
//                 handleQuestion("wind")
//               }
//               className="px-3 py-2 bg-gray-100 rounded-xl text-sm"
//             >
//               🌬 Wind?
//             </button>
//           </div>

//           {answer && (
//             <div className="mt-4 p-4 bg-gray-50 rounded-2xl text-sm">
//               {answer}
//             </div>
//           )}
//         </div>
//       )}
//     </>
//   );
// }