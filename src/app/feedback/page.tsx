import React, { useEffect, useState } from 'react';

export default function FeedbackPage(){
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{ fetch('/api/feedback').then(r=>r.json()).then(d=>setItems(d||[])).catch(()=>setItems([])); },[]);

  return (
    <div>
      <h2>Feedback</h2>
      <div style={{marginTop:12}}>
        {items.map(it=> (
          <div key={it._id} style={{padding:8, borderRadius:8, background:'#fff', marginBottom:8}}>
            <strong>{it.title || 'Feedback'}</strong>
            <div style={{opacity:.8}}>{it.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
