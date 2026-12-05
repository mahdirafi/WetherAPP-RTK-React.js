import { WiCloud, WiDaySunny, WiRain } from "react-icons/wi";

const WeatherCard = ({ data }) => {
  const getWeatherIcon = (description) => {
    if (description.includes("sun")) {
      return <WiDaySunny className="text-6xl text-amber-400 drop-shadow" />;
    } else if (description.includes("cloud")) {
      return <WiCloud className="text-6xl text-slate-400 drop-shadow" />;
    } else if (
      description.includes("rain") ||
      description.includes("drizzle")
    ) {
      return <WiRain className="text-6xl text-blue-600 drop-shadow" />;
    } else {
      return <WiDaySunny className="text-6xl text-amber-400 drop-shadow" />;
    }
  };

  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/60 bg-white/50 p-6 text-center shadow-lg shadow-blue-900/10 ring-1 ring-black/5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-blue-400/20 blur-3xl" />

      <div className="relative">
        {/* Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/70 shadow-inner ring-1 ring-gray-100 transition duration-300 group-hover:scale-105">
          {getWeatherIcon(data.description)}
        </div>

        {/* Temperature */}
        <p className="mt-4 bg-gradient-to-b from-blue-600 to-blue-800 bg-clip-text text-6xl font-extrabold tracking-tight text-transparent">
          {Math.round(data.temperature)}°
          <span className="ml-0.5 text-3xl font-bold">C</span>
        </p>

        {/* Description */}
        <p className="mt-1 text-sm font-medium capitalize tracking-wide text-gray-500">
          {data.description}
        </p>

        {/* Divider */}
        <div className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        {/* City */}
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">
          {data.city}
        </h2>
      </div>
    </div>
  );
};

export default WeatherCard;