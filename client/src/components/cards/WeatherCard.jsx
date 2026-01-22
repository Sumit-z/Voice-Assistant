import { useState } from "react";

const WEATHER_DATA = {
  mumbai: { temp: 31, condition: "Humid", icon: "🌤️" },
  delhi: { temp: 28, condition: "Hazy", icon: "🌫️" },
  bangalore: { temp: 25, condition: "Pleasant", icon: "⛅" }
};

export default function WeatherCard() {
  const [city, setCity] = useState("mumbai");

  const data = WEATHER_DATA[city];

  return (
    <div className="bg-white/5 rounded-xl p-4 w-full">
      <div className="text-cyan-300 text-sm tracking-widest">
        WEATHER
      </div>

      <div className="mt-3 text-3xl">
        {data.icon} {data.temp}°C
      </div>

      <div className="text-gray-400">
        {data.condition}
      </div>

      <div className="flex gap-2 mt-4">
        {["mumbai", "delhi", "bangalore"].map(c => (
          <button
            key={c}
            onClick={() => setCity(c)}
            className={`px-3 py-1 rounded-full text-sm
              ${city === c
                ? "bg-cyan-500 text-black"
                : "bg-white/10 text-gray-300"}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
