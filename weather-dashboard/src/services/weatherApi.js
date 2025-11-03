// Minimal WeatherAPI.com wrapper for current + forecast
import axios from 'axios';

const KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE = 'https://api.weatherapi.com/v1';

async function getCurrentAndForecast(q){
  if(!KEY) {
    console.warn('REACT_APP_WEATHER_API_KEY not set. Returning mock data for', q);
    return mock(q);
  }
  try{
    const res = await axios.get(`${BASE}/forecast.json`, {
      params: { key: KEY, q: q, days: 3, aqi: 'no', alerts: 'no' }
    });
    // return structured object
    return {
      name: res.data.location.name,
      current: res.data.current,
      forecast: res.data.forecast
    };
  }catch(err){
    console.error('weather api error', err?.response?.data || err.message);
    return null;
  }
}

function mock(q){
  return {
    name: q,
    current: {
      temp_c: 28,
      humidity: 72,
      condition: { text: 'Partly cloudy' }
    },
    forecast: { forecastday: [] }
  };
}

export default { getCurrentAndForecast };
