import { LocateFixed } from "lucide-react";

function SearchBar({ getCurrentLocationWeather }) {
  return (
    <>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city name"
        />

        <button>
          Search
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
    </>
  );
}

export default SearchBar;