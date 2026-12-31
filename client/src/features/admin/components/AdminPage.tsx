import { useEffect, useState } from 'react';
import { adminApi, type Lesson, type StudentUser } from '../api/adminApi';

export function AdminPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [students, setStudents] = useState<StudentUser[]>([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedLesson, setSelectedLesson] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [titleUk, setTitleUk] = useState('');
  const [contentEn, setContentEn] = useState('');
  const [contentUk, setContentUk] = useState('');
  const [fen, setFen] = useState('');
  const [msg, setMsg] = useState('');

  async function refresh() {
    const [l, s] = await Promise.all([adminApi.listLessons(), adminApi.listStudents()]);
    setLessons(l.lessons);
    setStudents(s.users);
  }

  useEffect(() => { refresh().catch(console.error); }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    try {
      await adminApi.createLesson({
        title_uk: titleUk, title_en: titleEn,
        content_uk: contentUk, content_en: contentEn,
        fen: fen || undefined,
      });
      setTitleEn(''); setTitleUk(''); setContentEn(''); setContentUk(''); setFen('');
      await refresh();
      setMsg('Lesson created');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Error');
    }
  }

  async function onAssign(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    try {
      await adminApi.assignLesson(selectedStudent, selectedLesson);
      setMsg('Lesson assigned');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Error');
    }
  }

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui', display: 'grid', gap: 24, maxWidth: 720 }}>
      <h2>Admin — Lessons</h2>

      <form onSubmit={onCreate} style={{ display: 'grid', gap: 8, border: '1px solid #444', padding: 16 }}>
        <h3>Create lesson</h3>
        <input placeholder="Title (EN)" value={titleEn} onChange={e => setTitleEn(e.target.value)} required />
        <input placeholder="Title (UK)" value={titleUk} onChange={e => setTitleUk(e.target.value)} required />
        <textarea placeholder="Content (EN)" value={contentEn} onChange={e => setContentEn(e.target.value)} rows={3} required />
        <textarea placeholder="Content (UK)" value={contentUk} onChange={e => setContentUk(e.target.value)} rows={3} required />
        <input placeholder="FEN (optional)" value={fen} onChange={e => setFen(e.target.value)} />
        <button type="submit">Create lesson</button>
      </form>

      <form onSubmit={onAssign} style={{ display: 'grid', gap: 8, border: '1px solid #444', padding: 16 }}>
        <h3>Assign lesson to student</h3>
        <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} required>
          <option value="">— Select student —</option>
          {students.map(s => <option key={s.id} value={s.id}>{s.email}</option>)}
        </select>
        <select value={selectedLesson} onChange={e => setSelectedLesson(e.target.value)} required>
          <option value="">— Select lesson —</option>
          {lessons.map(l => <option key={l.id} value={l.id}>{l.title_en}</option>)}
        </select>
        <button type="submit">Assign</button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}
