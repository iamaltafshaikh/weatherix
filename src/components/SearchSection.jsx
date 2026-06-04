import {
  Search,
  ArrowRight,
  LocateFixed,
} from "lucide-react";

export default function SearchSection({
  city,
  setCity,
  searchWeather,
  getCurrentLocationWeather,
  loading,
  error,
}) {
  return (
    <>
      <div className="mt-10 flex items-center bg-white border border-gray-200 rounded-3xl p-3 shadow-sm max-w-2xl">
        <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
          <Search size={20} className="text-gray-500" />
        </div>

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && searchWeather()
          }
          placeholder="Search city..."
          className="flex-1 px-5 bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
        />

        <button
          onClick={searchWeather}
          className="bg-black text-white px-6 py-3 rounded-2xl font-medium flex items-center gap-2"
        >
          Search
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="mt-4">
        <button
          onClick={getCurrentLocationWeather}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 transition"
        >
          <LocateFixed size={18} />
          Use My Location
        </button>
      </div>

      {loading && (
        <p className="text-blue-500 mt-4">
          Loading weather...
        </p>
      )}

      {error && (
        <p className="text-red-500 mt-4">
          {error}
        </p>
      )}
    </>
  );
}