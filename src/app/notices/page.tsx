import React, { useEffect, useState } from 'react';

export default function NoticesPage() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{ fetch('/api/notices').then(r=>r.json()).then(d=>setItems(d||[])).catch(()=>setItems([])); },[]);

  return (
    <div>
      <h2>Notices</h2>
      <div style={{marginTop:12}}>
        {items.map(it=> (
          <div key={it._id} style={{padding:8, background:'#fbfbfd', marginBottom:8, borderRadius:8}}>
            <strong>{it.title}</strong>
            <div style={{opacity:.8}}>{it.content}</div>
          </div>
        ))}
        {items.length===0 && <div>No notices yet.</div>}
      </div>
    </div>
  );
}
