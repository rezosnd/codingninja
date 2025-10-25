import React, { useEffect, useState } from 'react';

export default function AttendancePage(){
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{ fetch('/api/attendance').then(r=>r.json()).then(d=>setItems(d||[])).catch(()=>setItems([])); },[]);

  return (
    <div>
      <h2>Attendance</h2>
      <div style={{marginTop:12}}>
        {items.map(it=> (
          <div key={it._id} style={{padding:8, borderRadius:8, background:'#fff', marginBottom:8}}>
            <div>{new Date(it.date).toLocaleDateString()} — {it.present ? 'Present' : 'Absent'}</div>
            <div style={{opacity:.8}}>{it.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
