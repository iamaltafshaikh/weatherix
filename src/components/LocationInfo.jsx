export default function LocationInfo({ weather }) {
  if (!weather) return null;

  return (
    <div className="mt-6 flex items-center gap-2 text-lg font-medium">
      📍 {weather.name}, {weather.sys.country}
    </div>
  );
}