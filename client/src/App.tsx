import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './features/auth/hooks/useAuth';
import { LoginForm } from './features/auth/components/LoginForm';
import { RegisterForm } from './features/auth/components/RegisterForm';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { AdminRoute } from './routes/AdminRoute';

function Home() {
  const { user, logout } = useAuth();
  return (
    <main style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>Chess Edu</h1>
      {user ? (
        <>
          <p>Signed in as <b>{user.email}</b> ({user.role})</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <p><Link to="/login">Login</Link> or <Link to="/register">Register</Link></p>
      )}
    </main>
  );
}

function StudentArea() {
  const { user } = useAuth();
  return <main style={{ padding: 24 }}><h2>My lessons</h2><p>Hello {user?.email}</p></main>;
}

function AdminArea() {
  return <main style={{ padding: 24 }}><h2>Admin panel</h2><p>Assign lessons here.</p></main>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/lessons" element={<StudentArea />} />
          </Route>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminArea />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
