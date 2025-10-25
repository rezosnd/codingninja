import React, { useEffect, useState } from 'react';

export default function ComplaintsPage(){
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{ fetch('/api/complaints').then(r=>r.json()).then(d=>setItems(d||[])).catch(()=>setItems([])); },[]);

  return (
    <div>
      <h2>Complaints</h2>
      <div style={{marginTop:12}}>
        {items.map(it=> (
          <div key={it._id} style={{padding:8, borderRadius:8, background:'#fff', marginBottom:8}}>
            <strong>{it.title}</strong>
            <div style={{opacity:.8}}>{it.description}</div>
            <div style={{marginTop:6, fontSize:12, color:'#666'}}>{it.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
