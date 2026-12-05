<div align="center">

# 🌦️ Weather App — React + Redux Toolkit

A clean, responsive weather application that fetches real-time weather data for any city using the OpenWeatherMap API, with state managed by Redux Toolkit.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-API-EB6E4B)
![License](https://img.shields.io/badge/license-MIT-green)

[Live Demo](https://your-live-demo-link.com) · [Report Bug](https://github.com/mahdirafi/WetherAPP-RTK-React.js/issues) · [Request Feature](https://github.com/mahdirafi/WetherAPP-RTK-React.js/issues)

</div>

---

## 📸 Preview

<!-- CHECK: add a real screenshot at this path -->
![Weather App Preview](![alt text](image.png))

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [State Management](#-state-management)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [API Reference](#-api-reference)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 📌 About the Project

**Weather App** lets users search for any city and instantly see its current temperature, weather condition and a matching icon. Asynchronous API calls and global state are handled with **Redux Toolkit** (`createAsyncThunk`), so loading and error states are predictable and easy to maintain.

The project was built to practice real-world patterns: async data fetching, centralized state management, component-based architecture and responsive UI design with Tailwind CSS.

---

## ✨ Features

- 🔍 **City search**: look up the weather for any city worldwide
- ⚡ **Quick city buttons**: one-click access to popular cities
- 🧹 **Clear button**: reset the search and remove displayed results
- 🌡️ **Live weather data**: temperature (°C) and condition description
- 🎨 **Dynamic weather icons**: sun, cloud and rain icons with distinct colors
- ⏳ **Loading state**: clear feedback while data is being fetched
- ❌ **Error handling**: friendly message for invalid cities or network issues
- 📱 **Fully responsive**: works on mobile, tablet and desktop
- ✨ **Modern UI**: glass-style cards, smooth hover effects and a hero header

---

## 🛠️ Tech Stack

| Category         | Technology                              |
| ---------------- | --------------------------------------- |
| Frontend library | React                                   |
| State management | Redux Toolkit, `createAsyncThunk`       |
| Styling          | Tailwind CSS                            |
| Icons            | React Icons (Weather Icons set)         |
| API              | OpenWeatherMap Current Weather API      |
| Build tool       | Vite <!-- CHECK: or Create React App --> |

---

## 📁 Project Structure

```
WetherAPP-RTK-React.js/
├── public/
├── src/
│   ├── Components/
│   │   ├── WeatherApp.jsx      # Main container: search, buttons, results
│   │   └── WeatherCard.jsx     # Displays one city's weather data
│   ├── redux/                  # <!-- CHECK: folder name -->
│   │   ├── store.js            # Redux store configuration
│   │   └── weatherSlice.js     # Slice, thunk and reducers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                        # API key (not committed)
├── package.json
└── README.md
```

---

## 🧠 State Management

The weather feature is managed by a single Redux slice.

**State shape**

```js
{
  weatherData: [],   // list of fetched city weather objects
  loading: false,    // true while a request is in progress
  error: null        // error message, if any
}
```

**Async thunk**

- `fetchWeatherData(city)` calls the OpenWeatherMap API and handles the `pending`, `fulfilled` and `rejected` states.

**Reducers**

- `clearWeatherData()` resets the stored weather results.

**Data flow**

```
User searches city
        ↓
dispatch(fetchWeatherData(city))
        ↓
pending → loading = true
        ↓
fulfilled → weatherData updated  |  rejected → error set
        ↓
WeatherCard renders the result
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm or yarn
- A free API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/mahdirafi/WetherAPP-RTK-React.js.git
   cd WetherAPP-RTK-React.js
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables** (see the next section)

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. Open the app at `http://localhost:5173`

---

## 🔐 Environment Variables

Create a `.env` file in the project root:

```env
# CHECK: use the exact variable name your code reads
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

> ⚠️ Never commit your `.env` file. Make sure it is listed in `.gitignore`.

---

## 📜 Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the development server      |
| `npm run build`   | Create a production build         |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run ESLint                        |

---

## 🌐 API Reference

This project uses the **OpenWeatherMap Current Weather Data** endpoint:

```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&units=metric&appid={API_KEY}
```

**Data used from the response**

| Field                   | Usage                      |
| ----------------------- | -------------------------- |
| `name`                  | City name                  |
| `main.temp`             | Temperature in °C          |
| `weather[0].description`| Condition text and icon    |

---

## 🔮 Future Improvements

- [ ] 5-day weather forecast
- [ ] Search by current location (Geolocation API)
- [ ] °C / °F unit toggle
- [ ] Recent search history saved in `localStorage`
- [ ] Additional weather details (humidity, wind speed, pressure)
- [ ] Dark mode
- [ ] Unit and integration tests

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome.

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

**MD Mahdi**
Web Developer

- GitHub: [@mahdirafi](https://github.com/mahdirafi)

---

<div align="center">

⭐ If you like this project, give it a star!

</div>