# Database Schema (v0.1)

users(id PK, email UNIQUE, password_hash, role, locale, xp, level, title, created_at)
chapters(id PK, order_index, title_uk, title_en)
modules(id PK, chapter_id FK, order_index, title_uk, title_en, theme)
steps(id PK, module_id FK, order_index, type, content_uk, content_en, fen, pgn, expected_move)
tests(id PK, after_chapter_id FK, payload_json)
assignments(id PK, student_id FK, module_id FK, assigned_at, assigned_by FK)
progress(id PK, student_id FK, step_id FK, completed_at, xp_awarded)

# Student visibility rule (enforced in every query):
# A student can SELECT a step only if there is an assignment for (student, module of that step).
