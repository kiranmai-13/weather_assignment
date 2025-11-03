import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import weatherApi from '../services/weatherApi';

export const fetchWeatherForCity = createAsyncThunk(
  'weather/fetchForCity',
  async (cityName, thunkAPI) => {
    const data = await weatherApi.getCurrentAndForecast(cityName);
    return data;
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    cities: []
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchWeatherForCity.fulfilled, (state, action) => {
      const payload = action.payload;
      if(!payload) return;
      const idx = state.cities.findIndex(c => c.name.toLowerCase() === payload.name.toLowerCase());
      if(idx >= 0) state.cities[idx] = payload;
      else state.cities.push(payload);
    });
  }
});

export const selectCities = state => state.weather.cities;
export const selectByName = (state, name) => state.weather.cities.find(c=>c.name.toLowerCase()===decodeURIComponent(name).toLowerCase());

export default weatherSlice.reducer;
