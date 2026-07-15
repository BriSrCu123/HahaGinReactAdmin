import { useMemo, useState } from 'react';
import Mock from 'mockjs';
import { pick } from '../../utils/random';

interface UserRow {
  id: number;
  name: string;
  email: string;
  role: string;
  dept: string;
  status: 'online' | 'offline' | 'busy';
  lastLogin: string;
  color: string;
}

const palette = ['#0d9488', '#10b981', '#06b6d4', '#0ea5e9', '#14b8a6', '#0891b2'];
const roleList = ['超级管理员', '运营', '开发', '财务', '访客'];
const deptList = ['技术部', '产品部', '运营部', '财务部', '市场部'];
const statusList: UserRow['status'][] = ['online', 'offline', 'busy'];

function buildUsers(): UserRow[] {
  return Array.from({ length: 14 }).map((_, i) => {
    const name = Mock.Random.cname();
    return {
      id: i + 1,
      name,
      email: Mock.mock('@email'),
      role: pick(roleList),
      dept: pick(deptList),
      status: pick(statusList),
      lastLogin: Mock.mock('@datetime("MM-dd HH:mm")'),
      color: palette[i % palette.length],
    };
  });
}

const statusLabel: Record<UserRow['status'], string> = { online: '在线', offline: '离线', busy: '忙碌' };

export default function Users() {
  const [users] = useState<UserRow[]>(buildUsers);
  const [keyword, setKeyword] = useState('');
  const [role, setRole] = useState('全部');

  const filtered = useMemo(() => {
    return users.filter(u => {
      const kw = keyword.trim();
      const matchKw = !kw || u.name.includes(kw) || u.email.toLowerCase().includes(kw.toLowerCase());
      const matchRole = role === '全部' || u.role === role;
      return matchKw && matchRole;
    });
  }, [users, keyword, role]);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2 className="page-title">用户管理</h2>
          <p className="page-sub">共 {users.length} 位用户，在线 {users.filter(u => u.status === 'online').length} 人</p>
        </div>
        <div className="toolbar">
          <input className="search-input" placeholder="搜索姓名或邮箱…" value={keyword} onChange={e => setKeyword(e.target.value)} />
          <select className="form-select" value={role} onChange={e => setRole(e.target.value)} style={{ height: 36 }}>
            <option>全部</option>
            {roleList.map(r => <option key={r}>{r}</option>)}
          </select>
          <button className="btn btn-primary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            新增用户
          </button>
        </div>
      </div>

      <div className="glass-card padded-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>用户</th><th>邮箱</th><th>角色</th><th>部门</th><th>状态</th><th>最近登录</th><th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="mini-avatar" style={{ background: `linear-gradient(135deg, ${u.color}, ${u.color}cc)` }}>{u.name.slice(-1)}</span>
                    <span className="cell-strong">{u.name}</span>
                  </div>
                </td>
                <td style={{ fontFamily: 'monospace', fontSize: 13 }}>{u.email}</td>
                <td><span className="chip">{u.role}</span></td>
                <td>{u.dept}</td>
                <td><span className={`status-pill ${u.status}`}><span className="dot" />{statusLabel[u.status]}</span></td>
                <td style={{ color: 'var(--text-muted)' }}>{u.lastLogin}</td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" title="编辑">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                    </button>
                    <button className="icon-btn danger" title="删除">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="empty-state">没有匹配的用户</div>}
      </div>
    </div>
  );
}
