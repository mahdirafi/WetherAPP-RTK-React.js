import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import bgImage from "../assets/bg.png";
import WeatherCard from "./WeatherCard.jsx";
import {
  fetchWeatherData,
  clearWeatherData,
} from "../Redux/features/weather/weatherSlice";

const quickCities = [
  "Dhaka",
  "Chittagong",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Cox's Bazar",
  "London",
  "New York",
  "Tokyo",
  "Paris",
  "Dubai",
  "Singapore",
  "Kuala Lumpur",
  "Delhi",
  "Mumbai",
  "Karachi",
  "Riyadh",
  "Istanbul",
  "Cairo",
  "Moscow",
  "Berlin",
  "Rome",
  "Madrid",
  "Toronto",
  "Los Angeles",
  "Sydney",
  "Seoul",
  "Beijing",
  "Bangkok",
  "Jakarta",
];

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const { weatherData, loading, error } = useSelector((state) => state.weather);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    dispatch(fetchWeatherData(city.trim()));
    setCity("");
  };

  const handleQuickSearch = (name) => {
    dispatch(fetchWeatherData(name));
  };

  const handleClear = () => {
    setCity("");
    dispatch(clearWeatherData());
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-300 via-blue-200 to-indigo-300">
      <div className="px-6 pt-6 pb-16 container max-w-5xl mx-auto">
        {/* Image  */}
        <div className="flex items-center justify-center">
          <img
            src={bgImage}
            alt="weather"
            className="h-64 w-64 object-contain drop-shadow-xl md:h-80 md:w-80"
          />
        </div>

        {/* H1 */}
        <h1 className="text-center mb-3 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Weather Dashboard
        </h1>

        {/* P (badge) */}
        <div className="w-full flex justify-center">
          <p className="mx-auto inline-flex items-center rounded-full bg-white/60 px-3.5 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20 backdrop-blur">
            Fetches weather data for cities using Redux Toolkit &amp; Redux
            Thunk
          </p>
        </div>

        {/* Search form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 mb-3 flex flex-wrap gap-2 md:gap-4"
        >
          <input
            type="text"
            placeholder="Enter city name"
            aria-label="City name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="grow rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm transition duration-150 ease-in-out hover:border-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition duration-150 ease-in-out hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Search Weather
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition duration-150 ease-in-out hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 active:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Clear
          </button>
        </form>

        {/* Quick search */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-800">
            Quick search:
          </span>
          {quickCities.map((name) => (
            <button
              key={name}
              type="button"
              disabled={loading}
              onClick={() => handleQuickSearch(name)}
              className="cursor-pointer rounded-full bg-white/70 px-3 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20 backdrop-blur transition duration-150 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {name}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="mb-6 flex items-center justify-center gap-3 text-blue-800">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
            <p className="text-sm font-medium">Loading weather data...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-600 ring-1 ring-inset ring-red-600/20">
            {error}
          </div>
        )}

        {/* Cards */}
        {weatherData?.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {weatherData.map((data) => (
              <WeatherCard key={data.id} data={data} />
            ))}
          </div>
        ) : (
          !loading &&
          !error && (
            <div className="rounded-2xl border-2 border-dashed border-blue-400/60 bg-white/30 py-12 text-center backdrop-blur">
              <p className="text-lg font-semibold text-gray-900">
                No cities added yet!
              </p>
              <p className="mt-1 text-sm text-gray-700">
                Search for a city above to see its weather.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
