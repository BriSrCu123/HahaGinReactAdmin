import Mock from 'mockjs';
import { pickN } from '../../utils/random';

interface RoleCard {
  id: number;
  name: string;
  desc: string;
  users: number;
  color: string;
  permissions: string[];
  builtIn: boolean;
}

const permPool = ['用户查看', '用户新增', '用户编辑', '用户删除', '角色管理', '菜单配置', '日志查看', '系统设置', '数据导出', '部门管理'];

function buildRoles(): RoleCard[] {
  const defs: Array<Pick<RoleCard, 'name' | 'desc' | 'color' | 'builtIn'>> = [
    { name: '超级管理员', desc: '拥有系统全部权限', color: '#0d9488', builtIn: true },
    { name: '运营经理', desc: '负责日常运营与内容管理', color: '#10b981', builtIn: false },
    { name: '开发工程师', desc: '系统开发与维护', color: '#06b6d4', builtIn: false },
    { name: '财务专员', desc: '财务数据查看与导出', color: '#0ea5e9', builtIn: false },
    { name: '审计员', desc: '只读审计与日志查看', color: '#14b8a6', builtIn: false },
    { name: '访客', desc: '仅可查看公开内容', color: '#94a3b8', builtIn: true },
  ];
  return defs.map((d, i) => ({
    id: i + 1,
    ...d,
    users: Mock.mock('@integer(1, 60)'),
    permissions: pickN(permPool, Mock.mock('@integer(3, 6)')),
  }));
}

const roles = buildRoles();

export default function Roles() {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2 className="page-title">角色管理</h2>
          <p className="page-sub">共 {roles.length} 个角色，分配权限并控制访问范围</p>
        </div>
        <div className="toolbar">
          <button className="btn btn-primary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            新建角色
          </button>
        </div>
      </div>

      <div className="card-grid cols-3">
        {roles.map(r => (
          <div className="glass-card padded-card" key={r.id} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="mini-avatar" style={{ background: `linear-gradient(135deg, ${r.color}, ${r.color}cc)` }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </span>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)' }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.users} 位用户</div>
                </div>
              </div>
              {r.builtIn && <span className="badge muted">内置</span>}
            </div>

            <p style={{ fontSize: 13, color: 'var(--text-body)', margin: 0 }}>{r.desc}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {r.permissions.map(p => <span className="chip" key={p}>{p}</span>)}
            </div>

            <div className="row-actions" style={{ marginTop: 'auto' }}>
              <button className="btn btn-ghost" style={{ height: 32, fontSize: 12 }}>编辑权限</button>
              {!r.builtIn && <button className="btn btn-ghost" style={{ height: 32, fontSize: 12, color: '#dc2626' }}>删除</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
