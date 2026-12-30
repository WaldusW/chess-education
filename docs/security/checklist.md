# Security Checklist

- [ ] Passwords hashed with bcrypt (cost >= 12) or argon2id
- [ ] JWT secret from env, never committed; rotate on leak
- [ ] Auth middleware verifies JWT on every protected route
- [ ] Role guard middleware: admin-only routes reject students
- [ ] Every student query filters by assignment (no trusting client IDs)
- [ ] Parameterized SQL only (no string concatenation)
- [ ] Rate limit /auth/login and /auth/register
- [ ] CORS restricted to CORS_ORIGIN env value
- [ ] Helmet headers on server
- [ ] HTTPS enforced in production (Render provides)
- [ ] Input validation (zod/joi) on every controller
- [ ] Error responses don't leak stack traces in production
