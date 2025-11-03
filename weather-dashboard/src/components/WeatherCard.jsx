import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toggleFavorite } from '../redux/favoritesSlice';

export default function WeatherCard({ city }){
  const dispatch = useDispatch();
  if(!city || !city.current) return null;
  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <h4 style={{margin:0}}>{city.name}</h4>
          <div className="muted">{city.current.condition.text}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:22}}>{city.current.temp_c}°C</div>
          <div className="muted">Humidity: {city.current.humidity}%</div>
        </div>
      </div>

      <div style={{marginTop:10, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <Link to={'/city/' + encodeURIComponent(city.name)}>View details →</Link>
        <button className="btn" onClick={()=> dispatch(toggleFavorite(city.name))}>★</button>
      </div>
    </div>
  );
}
