import {
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";

export default function HourlyForecast({
  hourlyForecast,
}) {
  if (!hourlyForecast.length) return null;

  return (
    <section className="mt-20">
      <h2 className="text-4xl font-semibold mb-8">
        Hourly Forecast
      </h2>

      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
        <div style={{ width: "100%", height: 350 }}>
          <ResponsiveContainer>
            <AreaChart data={hourlyForecast}>
              <defs>
                <linearGradient
                  id="tempGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#60a5fa"
                    stopOpacity={0.6}
                  />
                  <stop
                    offset="95%"
                    stopColor="#60a5fa"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="time" />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="temp"
                stroke="#2563eb"
                fill="url(#tempGradient)"
                strokeWidth={3}
              />

            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}