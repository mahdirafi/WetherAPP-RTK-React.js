<div align="center">

# 🌦️ Weather App — React + Redux Toolkit

A clean, responsive weather app that shows real-time weather for any city using the OpenWeatherMap API, with state managed by Redux Toolkit.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

</div>

## 📸 Preview

![Weather App Preview](./image.png)

## ✨ Features

- 🔍 Search weather by city name
- ⚡ Quick city buttons for popular cities
- 🧹 Clear button to reset results
- 🌡️ Live temperature (°C) and weather condition
- 🎨 Dynamic weather icons (sun, cloud, rain)
- ⏳ Loading and ❌ error states
- 📱 Fully responsive design

## 🛠️ Tech Stack

- **React**: UI library
- **Redux Toolkit** (`createAsyncThunk`): state management and async API calls
- **Tailwind CSS**: styling
- **React Icons**: weather icons
- **OpenWeatherMap API**: weather data

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/mahdirafi/WetherAPP-RTK-React.js.git
cd WetherAPP-RTK-React.js

# 2. Install dependencies
npm install

# 3. Add your API key (see below), then start the app
npm run dev
```

## 🔐 Environment Variables

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).

## 👨‍💻 Author

**MD Mahdi** — [@mahdirafi](https://github.com/mahdirafi)