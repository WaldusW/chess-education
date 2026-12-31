import { useEffect, useState } from 'react';
import { lessonsApi } from '../api/lessonsApi';
import type { Lesson } from '../../admin/api/adminApi';

export function MyLessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [active, setActive] = useState<Lesson | null>(null);

  useEffect(() => {
    lessonsApi.myLessons().then(r => setLessons(r.lessons)).catch(console.error);
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h2>My lessons</h2>
      {lessons.length === 0 && <p>No lessons assigned yet.</p>}
      <ul>
        {lessons.map(l => (
          <li key={l.id}>
            <button onClick={() => setActive(l)}>{l.title_en}</button>
          </li>
        ))}
      </ul>
      {active && (
        <article style={{ border: '1px solid #444', padding: 16, marginTop: 16 }}>
          <h3>{active.title_en} / {active.title_uk}</h3>
          <p>{active.content_en}</p>
          <p>{active.content_uk}</p>
          {active.fen && <p><small>FEN: {active.fen}</small></p>}
        </article>
      )}
    </div>
  );
}
