import { useState } from 'react';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Users from './pages/Users';
import Roles from './pages/Roles';
import Menus from './pages/Menus';
import Departments from './pages/Departments';
import Logs from './pages/Logs';
import Settings from './pages/Settings';
import './App.css';

const pages: Record<string, React.ReactNode> = {
  '/dashboard': <Dashboard />,
  '/analytics': <Analytics />,
  '/users': <Users />,
  '/roles': <Roles />,
  '/menus': <Menus />,
  '/departments': <Departments />,
  '/logs': <Logs />,
  '/settings': <Settings />,
};

function App() {
  const [route, setRoute] = useState('/dashboard');

  return (
    <AdminLayout activePath={route} onNavigate={setRoute}>
      {pages[route] ?? <Dashboard />}
    </AdminLayout>
  );
}

export default App;
