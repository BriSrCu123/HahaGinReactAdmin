import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import CursorGlow from '../../components/Dashboard/CursorGlow';
import './index.css';

interface AdminLayoutProps {
  activePath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export default function AdminLayout({ activePath, onNavigate, children }: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="admin-layout">
      {/* Aurora background layer */}
      <div className="aurora-bg">
        <div className="aurora-orb orb-1" />
        <div className="aurora-orb orb-2" />
        <div className="aurora-orb orb-3" />
        <div className="aurora-orb orb-4" />
      </div>

      {/* Noise grain overlay */}
      <div className="noise-overlay" />

      <Header collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="admin-body">
        <Sidebar collapsed={collapsed} activePath={activePath} onNavigate={onNavigate} />
        <main className="admin-content">
          <CursorGlow />
          {children}
        </main>
      </div>
    </div>
  );
}
