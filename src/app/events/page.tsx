import React, { useState } from 'react';

export default function EventsPage() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [loading, setLoading] = useState(false);

  async function create() {
    setLoading(true);
    await fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, description: desc, startAt: new Date().toISOString() }) });
    setLoading(false);
    setTitle(''); setDesc('');
    // reload page (simple)
    window.location.reload();
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>Events</h2>
      </div>
      <div style={{marginTop:12, marginBottom:12}}>
        <input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} style={{padding:8, width:'60%', marginRight:8}} />
        <input placeholder="Short description" value={desc} onChange={(e)=>setDesc(e.target.value)} style={{padding:8, width:'30%'}} />
        <button onClick={create} disabled={loading} style={{marginLeft:8, padding:'8px 12px'}}>Create</button>
      </div>
      <div id="events-list">Loading...</div>
    </div>
  );
}
