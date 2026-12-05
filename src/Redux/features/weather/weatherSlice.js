import { createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";


// fetch weather data api from openweather map.org
export const fetchWeatherData = createAsyncThunk("weather/fetchWeatherData", async (cityName) => {
    const apiKey = "1d4f978aec8a04a8c0b7503c9fc638b5";
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`);
    const data = await response.json();
    if (!response.ok) {
      return isRejectedWithValue(data.message || "Something went wrong");
    }

    return {
      id: data.id,
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
    };
  }
);

const initialState = {
  weatherData: [],
  loading: false,
  error: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    clearWeatherData: (state) => {
      state.weatherData = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.loading = false;
        const exists = state.weatherData.some((w) => w.id === action.payload.id);
        if (!exists) state.weatherData.push(action.payload);
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { clearWeatherData } = weatherSlice.actions;
export default weatherSlice.reducer;