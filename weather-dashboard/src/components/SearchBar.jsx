import React, {useState} from 'react';

export default function SearchBar({ onSearch }){
  const [q,setQ] = useState('');
  return (
    <>
      <input
        placeholder="Search city (e.g. Chennai)"
        value={q}
        onChange={e=>setQ(e.target.value)}
        style={{flex:1, padding:8, borderRadius:8, border:'1px solid #e6e9ef'}}
      />
      <button className="btn" onClick={()=>{ if(q.trim()) { onSearch(q.trim()); setQ(''); }}}>Search</button>
    </>
  );
}
