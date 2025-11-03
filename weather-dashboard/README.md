# Weather Analytics Dashboard (Starter)

This is a starter React project for the **Weather Analytics Dashboard** assignment.

## Features included
- React + Hooks
- Redux Toolkit for state
- Recharts for charts
- WeatherAPI integration (replace API key)
- Search, favorites (stored in localStorage), unit toggle (C/F)
- Basic dashboard and city detail view

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a `.env` file in the project root with:
   ```
   REACT_APP_WEATHER_API_KEY=your_weatherapi_key_here
   ```

3. Start the dev server:
   ```
   npm start
   ```

## Note
This is a starter implementation intended to be extended. The app uses the WeatherAPI.com endpoints (current & forecast). See `src/services/weatherApi.js`.

