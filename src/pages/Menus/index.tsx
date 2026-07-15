import { useState } from 'react';

interface MenuNode {
  id: number;
  label: string;
  icon: string;
  path: string;
  type: '目录' | '菜单' | '按钮';
  visible: boolean;
  children?: MenuNode[];
}

const menuData: MenuNode[] = [
  {
    id: 1, label: '概览', icon: 'home', path: '/dashboard', type: '目录', visible: true,
    children: [
      { id: 11, label: '首页', icon: 'chart', path: '/dashboard', type: '菜单', visible: true },
      { id: 12, label: '数据看板', icon: 'chart', path: '/analytics', type: '菜单', visible: true },
    ],
  },
  {
    id: 2, label: '管理', icon: 'users', path: '/users', type: '目录', visible: true,
    children: [
      { id: 21, label: '用户管理', icon: 'users', path: '/users', type: '菜单', visible: true,
        children: [
          { id: 211, label: '新增用户', icon: 'plus', path: '/users#add', type: '按钮', visible: true },
          { id: 212, label: '删除用户', icon: 'plus', path: '/users#del', type: '按钮', visible: false },
        ],
      },
      { id: 22, label: '角色管理', icon: 'role', path: '/roles', type: '菜单', visible: true },
      { id: 23, label: '菜单管理', icon: 'menu', path: '/menus', type: '菜单', visible: true },
      { id: 24, label: '部门管理', icon: 'dept', path: '/departments', type: '菜单', visible: true },
    ],
  },
  {
    id: 3, label: '系统', icon: 'setting', path: '/settings', type: '目录', visible: true,
    children: [
      { id: 31, label: '操作日志', icon: 'log', path: '/logs', type: '菜单', visible: true },
      { id: 32, label: '系统设置', icon: 'setting', path: '/settings', type: '菜单', visible: true },
    ],
  },
];

const typeColor: Record<MenuNode['type'], string> = {
  '目录': 'info',
  '菜单': 'success',
  '按钮': 'muted',
};

const icons: Record<string, React.ReactElement> = {
  home: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
  chart: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
  users: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>,
  role: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>,
  menu: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>,
  dept: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v18M18 3v18M6 8h12M6 16h12" /></svg>,
  log: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>,
  setting: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
  plus: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>,
};

function TreeNode({ node, depth }: { node: MenuNode; depth: number }) {
  const [open, setOpen] = useState(true);
  const hasChildren = !!node.children?.length;
  return (
    <div>
      <div className="tree-row" onClick={() => hasChildren && setOpen(o => !o)} style={{ paddingLeft: 12 + depth * 4 }}>
        <span className={`tree-toggle${hasChildren ? (open ? ' open' : '') : ' leaf'}`}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </span>
        <span className="tree-icon">{icons[node.icon] ?? icons.menu}</span>
        <span className="tree-label">{node.label}</span>
        <span className="tree-meta" style={{ fontFamily: 'monospace' }}>{node.path}</span>
        <span className={`badge ${typeColor[node.type]}`}>{node.type}</span>
        <span className={`badge ${node.visible ? 'success' : 'muted'}`}>{node.visible ? '显示' : '隐藏'}</span>
        <div className="row-actions">
          <button className="icon-btn" title="新增子项" onClick={e => e.stopPropagation()}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          </button>
          <button className="icon-btn danger" title="删除" onClick={e => e.stopPropagation()}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /></svg>
          </button>
        </div>
      </div>
      {hasChildren && open && (
        <div className="tree-children">
          {node.children!.map(c => <TreeNode key={c.id} node={c} depth={depth + 1} />)}
        </div>
      )}
    </div>
  );
}

export default function Menus() {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2 className="page-title">菜单管理</h2>
          <p className="page-sub">维护系统侧边栏菜单结构与按钮级权限</p>
        </div>
        <div className="toolbar">
          <button className="btn btn-ghost">展开全部</button>
          <button className="btn btn-primary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            新增菜单
          </button>
        </div>
      </div>

      <div className="glass-card padded-card">
        <div className="tree">
          {menuData.map(n => <TreeNode key={n.id} node={n} depth={0} />)}
        </div>
      </div>
    </div>
  );
}
