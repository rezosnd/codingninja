import React, { useEffect, useState } from 'react';

export default function ClubsPage(){
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{ fetch('/api/clubs').then(r=>r.json()).then(d=>setItems(d||[])).catch(()=>setItems([])); },[]);

  return (
    <div>
      <h2>Clubs</h2>
      <div style={{marginTop:12}}>
        {items.map(it=> (
          <div key={it._id} style={{padding:8, borderRadius:8, background:'#fff', marginBottom:8}}>
            <strong>{it.name}</strong>
            <div style={{opacity:.8}}>{it.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
