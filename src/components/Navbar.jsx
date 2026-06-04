import { CloudSun } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl shadow-lg">
      <div className="px-6 lg:px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-black flex items-center justify-center">
            <CloudSun size={22} className="text-white" />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">
            Weatherix
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium text-gray-500">
          <a href="#home">Home</a>
          <a href="#forecast">Forecast</a>
          <a href="#cities">Cities</a>
          <a href="#about">About</a>
        </nav>

        
      </div>
    </header>
  );
}