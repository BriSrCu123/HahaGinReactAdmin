import { useState } from 'react';
import Mock from 'mockjs';

interface DeptNode {
  id: number;
  name: string;
  leader: string;
  count: number;
  children?: DeptNode[];
}

const deptData: DeptNode[] = [
  {
    id: 1, name: '总公司', leader: '西柚', count: 128,
    children: [
      {
        id: 11, name: '技术部', leader: '林晚晴', count: 42,
        children: [
          { id: 111, name: '前端组', leader: '陈思远', count: 12 },
          { id: 112, name: '后端组', leader: '周明哲', count: 16 },
          { id: 113, name: '测试组', leader: '苏雨晴', count: 8 },
        ],
      },
      { id: 12, name: '产品部', leader: '顾南宇', count: 18 },
      { id: 13, name: '运营部', leader: '江以安', count: 24 },
      { id: 14, name: '财务部', leader: '韩沐辰', count: 9 },
      { id: 15, name: '市场部', leader: '沈知意', count: Mock.mock('@integer(12,30)') },
    ],
  },
];

function DeptNodeRow({ node, depth }: { node: DeptNode; depth: number }) {
  const [open, setOpen] = useState(true);
  const hasChildren = !!node.children?.length;
  return (
    <div>
      <div className="tree-row" onClick={() => hasChildren && setOpen(o => !o)} style={{ paddingLeft: 12 + depth * 4 }}>
        <span className={`tree-toggle${hasChildren ? (open ? ' open' : '') : ' leaf'}`}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </span>
        <span className="tree-icon">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l8-4 8 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01" /></svg>
        </span>
        <span className="tree-label">{node.name}</span>
        <span className="tree-meta">负责人：{node.leader}</span>
        <span className="chip">{node.count} 人</span>
        <div className="row-actions">
          <button className="icon-btn" title="新增子部门" onClick={e => e.stopPropagation()}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          </button>
          <button className="icon-btn" title="编辑" onClick={e => e.stopPropagation()}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
          </button>
        </div>
      </div>
      {hasChildren && open && (
        <div className="tree-children">
          {node.children!.map(c => <DeptNodeRow key={c.id} node={c} depth={depth + 1} />)}
        </div>
      )}
    </div>
  );
}

export default function Departments() {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2 className="page-title">部门管理</h2>
          <p className="page-sub">维护组织架构与部门层级关系</p>
        </div>
        <div className="toolbar">
          <button className="btn btn-primary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            新增部门
          </button>
        </div>
      </div>

      <div className="glass-card padded-card">
        <div className="tree">
          {deptData.map(n => <DeptNodeRow key={n.id} node={n} depth={0} />)}
        </div>
      </div>
    </div>
  );
}
