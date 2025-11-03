import React, {useEffect, useState} from 'react';
import WeatherCard from '../components/WeatherCard';
import SearchBar from '../components/SearchBar';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherForCity, selectCities } from '../redux/weatherSlice';

const sampleCities = ['Chennai','London','New York','Mumbai'];

export default function Home(){
  const dispatch = useDispatch();
  const cities = useSelector(selectCities);
  const [query,setQuery] = useState('');

  useEffect(()=>{
    // load sample cities on mount
    sampleCities.forEach(c => dispatch(fetchWeatherForCity(c)));
  },[dispatch]);

  return (
    <>
      <div className="searchRow">
        <SearchBar onSearch={(q)=>{ setQuery(''); dispatch(fetchWeatherForCity(q)); }} />
      </div>

      <h3>Favorites & Cities</h3>
      <div className="grid">
        {cities.map(c=> <WeatherCard key={c.name} city={c} />)}
      </div>
    </>
  );
}
