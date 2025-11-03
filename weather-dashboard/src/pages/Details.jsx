import React, {useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherForCity, selectByName } from '../redux/weatherSlice';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Details(){
  const { q } = useParams();
  const dispatch = useDispatch();
  const city = useSelector(s => selectByName(s, q));

  useEffect(()=>{
    if(q) dispatch(fetchWeatherForCity(q));
  },[q,dispatch]);

  if(!city) return <div className="card">No data yet for "{q}" — try searching.</div>;

  const hourly = (city.forecast && city.forecast.forecastday && city.forecast.forecastday[0].hour) || [];

  const chartData = hourly.slice(0,24).map(h=>({ time: h.time.split(' ')[1], temp: h.temp_c }));

  return (
    <div>
      <Link to="/">← Back</Link>
      <div className="card" style={{marginTop:12}}>
        <h3>{city.name} — {city.current.temp_c}°C</h3>
        <p className="muted">{city.current.condition.text}</p>

        <h4 style={{marginTop:12}}>24-hour Temperature</h4>
        <div style={{height:260}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="temp" stroke="#2563eb" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
