// layouts/PlainLayout.jsx  (no header/footer)
import { Outlet } from 'react-router-dom';

export default function PlainLayout() {
  return (
    <main className="min-h-screen">
      <Outlet />
    </main>
  );
}