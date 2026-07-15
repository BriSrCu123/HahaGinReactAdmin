import { useState } from 'react';

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="glass-card padded-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>{desc}</p>
      </div>
      {children}
    </div>
  );
}

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return <div className={`switch${on ? ' on' : ''}`} onClick={() => onChange(!on)} role="switch" aria-checked={on} />;
}

function ToggleRow({ label, hint, on, onChange }: { label: string; hint: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '12px 0', borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-heading)' }}>{label}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{hint}</div>
      </div>
      <Toggle on={on} onChange={onChange} />
    </div>
  );
}

export default function Settings() {
  const [siteName, setSiteName] = useState('GinReactAdmin');
  const [slogan, setSlogan] = useState('纯 AI 驱动的现代管理系统');
  const [language, setLanguage] = useState('zh-CN');
  const [timezone, setTimezone] = useState('Asia/Shanghai');
  const [register, setRegister] = useState(true);
  const [emailVerify, setEmailVerify] = useState(true);
  const [twoFA, setTwoFA] = useState(false);
  const [maintenance, setMaintenance] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2 className="page-title">系统设置</h2>
          <p className="page-sub">配置站点基本信息、安全策略与运维选项</p>
        </div>
        <div className="toolbar">
          <button className="btn btn-ghost">重置</button>
          <button className="btn btn-primary">保存更改</button>
        </div>
      </div>

      <Section title="基本信息" desc="站点名称与本地化配置">
        <div className="form-grid">
          <label>站点名称</label>
          <div className="form-field">
            <input className="form-input" value={siteName} onChange={e => setSiteName(e.target.value)} />
            <span className="form-hint">显示在浏览器标签与登录页</span>
          </div>
          <label>站点标语</label>
          <div className="form-field">
            <input className="form-input" value={slogan} onChange={e => setSlogan(e.target.value)} />
          </div>
          <label>系统语言</label>
          <div className="form-field">
            <select className="form-select" value={language} onChange={e => setLanguage(e.target.value)}>
              <option value="zh-CN">简体中文</option>
              <option value="en-US">English</option>
              <option value="ja-JP">日本語</option>
            </select>
          </div>
          <label>时区</label>
          <div className="form-field">
            <select className="form-select" value={timezone} onChange={e => setTimezone(e.target.value)}>
              <option>Asia/Shanghai</option>
              <option>Asia/Tokyo</option>
              <option>UTC</option>
              <option>America/New_York</option>
            </select>
          </div>
        </div>
      </Section>

      <Section title="安全策略" desc="控制账号注册与登录安全">
        <ToggleRow label="允许自助注册" hint="关闭后新用户需管理员手动创建" on={register} onChange={setRegister} />
        <ToggleRow label="邮箱验证" hint="注册时需要验证邮箱有效性" on={emailVerify} onChange={setEmailVerify} />
        <ToggleRow label="强制两步验证" hint="登录时需要额外的验证码校验" on={twoFA} onChange={setTwoFA} />
      </Section>

      <Section title="运维选项" desc="系统维护与数据备份">
        <ToggleRow label="维护模式" hint="开启后普通用户将无法访问系统" on={maintenance} onChange={setMaintenance} />
        <ToggleRow label="自动备份" hint="每日凌晨自动备份数据库到云端" on={autoBackup} onChange={setAutoBackup} />
      </Section>
    </div>
  );
}
