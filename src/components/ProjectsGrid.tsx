"use client";
import React, { useEffect, useState } from 'react';

type EventItem = {
  _id: string;
  title: string;
  description?: string;
  startAt?: string;
};

export default function ProjectsGrid() {
  const [items, setItems] = useState<EventItem[]>([]);
  useEffect(() => {
    fetch('/api/events')
      .then((r) => r.json())
      .then((data) => setItems(data || []))
      .catch(() => setItems([]));
  }, []);

  return (
    <div>
      <div className="projects-section-header">
        <p>Projects</p>
        <p className="time">Today</p>
      </div>
      <div className="project-boxes">
        {items.length === 0 && <div>No events yet — add one from the Events page.</div>}
        {items.map((it) => (
          <div key={it._id} className="project-box">
            <div className="project-box-header"><span>{it.startAt ? new Date(it.startAt).toLocaleDateString() : '—'}</span></div>
            <div className="project-box-content-header"><p className="box-content-header">{it.title}</p></div>
            <div className="box-progress-wrapper">
              <p className="box-progress-header">Description</p>
              <div style={{height:12}}>{it.description}</div>
            </div>
            <div className="project-box-footer">
              <div className="participants">Organizer</div>
              <div className="days-left">Upcoming</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
