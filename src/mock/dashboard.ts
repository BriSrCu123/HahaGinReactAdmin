import Mock from 'mockjs';

const Random = Mock.Random;

const totalUsers = Mock.mock('@integer(2800, 5200)');

export interface TodoItem {
  id: number;
  title: string;
  priority: 'high' | 'medium' | 'low';
  deadline: string;
  done: boolean;
}

export interface QuickAction {
  icon: string;
  label: string;
  color: string;
}

export interface MonitorItem {
  label: string;
  value: number;
  color: string;
}

export interface Notification {
  id: number;
  icon: string;
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

export interface LoginRecord {
  name: string;
  ip: string;
  time: string;
  device: string;
  avatar: string;
}

export function mockDashboardData() {
  const normalPct = 42;
  const vipPct = 28;
  const adminPct = 18;
  const guestPct = 100 - normalPct - vipPct - adminPct;

  return {
    totalUsers,
    greeting: {
      date: Random.date('yyyy年MM月dd日'),
      weekday: ['日', '一', '二', '三', '四', '五', '六'][new Date().getDay()],
      hour: new Date().getHours(),
    },
    quickStats: [
      { label: '待处理工单', value: Mock.mock('@integer(3,18)'), color: '#0d9488' },
      { label: '待审核', value: Mock.mock('@integer(1,8)'), color: '#10b981' },
      { label: '系统消息', value: Mock.mock('@integer(5,25)'), color: '#06b6d4' },
    ],
    stats: [
      {
        label: '总用户',
        rawValue: totalUsers,
        trend: '12.5%',
        trendDir: 'up',
        iconBg: 'rgba(13,148,136,0.1)',
        iconColor: '#0d9488',
        iconPath: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      },
      {
        label: '今日访问',
        rawValue: Mock.mock('@integer(800, 3000)'),
        trend: '8.2%',
        trendDir: 'up',
        iconBg: 'rgba(16,185,129,0.1)',
        iconColor: '#10b981',
        iconPath: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
      },
      {
        label: '活跃会话',
        rawValue: Mock.mock('@integer(200, 800)'),
        trend: '3.1%',
        trendDir: 'down',
        iconBg: 'rgba(6,182,212,0.1)',
        iconColor: '#06b6d4',
        iconPath: '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
      },
      {
        label: '系统健康',
        rawValue: 999,
        trend: '0.1%',
        trendDir: 'up',
        iconBg: 'rgba(22,163,74,0.1)',
        iconColor: '#16a34a',
        iconPath: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
        isPercent: true,
      },
    ],
    donut: {
      total: totalUsers,
      segments: [
        { label: '普通用户', pct: normalPct, color: '#0d9488' },
        { label: 'VIP 用户', pct: vipPct, color: '#14b8a6' },
        { label: '管理员', pct: adminPct, color: '#2dd4bf' },
        { label: '访客', pct: guestPct, color: '#99f6e4' },
      ],
    },
    trendPeriods: ['今日', '本周', '本月', '本年'] as string[],
    trendData: {
      labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
      values: [120, 80, 60, 200, 340, 280, 190, 150],
    },
    todos: [
      { id: 1, title: '审核新用户注册申请', priority: 'high' as const, deadline: '今天 18:00', done: false },
      { id: 2, title: '更新角色权限配置表', priority: 'medium' as const, deadline: '明天 12:00', done: false },
      { id: 3, title: '清理过期操作日志', priority: 'low' as const, deadline: '07/18', done: false },
      { id: 4, title: '备份数据库到云端', priority: 'high' as const, deadline: '今天 22:00', done: true },
      { id: 5, title: '检查系统安全更新', priority: 'medium' as const, deadline: '07/20', done: false },
    ] as TodoItem[],
    quickActions: [
      { icon: 'user-plus', label: '新增用户', color: '#0d9488' },
      { icon: 'shield', label: '角色配置', color: '#10b981' },
      { icon: 'settings', label: '系统设置', color: '#06b6d4' },
      { icon: 'file-text', label: '查看日志', color: '#0ea5e9' },
      { icon: 'download', label: '数据导出', color: '#16a34a' },
      { icon: 'help-circle', label: '帮助文档', color: '#f59e0b' },
    ] as QuickAction[],
    monitors: [
      { label: 'CPU', value: Mock.mock('@integer(25,85)'), color: '' },
      { label: '内存', value: Mock.mock('@integer(40,92)'), color: '' },
      { label: '磁盘', value: Mock.mock('@integer(30,78)'), color: '' },
      { label: '网络', value: Mock.mock('@integer(10,60)'), color: '' },
    ] as MonitorItem[],
    notifications: [
      { id: 1, icon: '🔔', title: '系统更新通知', desc: 'v2.4.0 已发布，包含安全修复', time: '5分钟前', read: false },
      { id: 2, icon: '⚠️', title: '磁盘空间预警', desc: '磁盘使用率已超过80%', time: '1小时前', read: false },
      { id: 3, icon: '✅', title: '备份完成', desc: '每日自动备份已成功完成', time: '3小时前', read: true },
      { id: 4, icon: '👤', title: '新用户注册', desc: '有3位新用户等待审核', time: '5小时前', read: true },
    ] as Notification[],
    recentLogins: [
      { name: '西柚', ip: '192.168.1.100', time: '14:32', device: 'Chrome / Windows', avatar: '🍊' },
      { name: '林晚晴', ip: '10.0.0.55', time: '13:18', device: 'Safari / macOS', avatar: '🐱' },
      { name: '陈思远', ip: '172.16.0.22', time: '11:05', device: 'Firefox / Linux', avatar: '🧑' },
      { name: '周明哲', ip: '192.168.1.201', time: '09:47', device: 'Edge / Windows', avatar: '👨' },
    ] as LoginRecord[],
    activities: [
      { user: '西柚', action: '登录系统', time: Random.time('HH:mm'), status: 'success', statusLabel: '成功' },
      { user: '林晚晴', action: '修改用户权限', time: Random.time('HH:mm'), status: 'warning', statusLabel: '待审核' },
      { user: '陈思远', action: '删除角色', time: Random.time('HH:mm'), status: 'error', statusLabel: '拒绝' },
      { user: '周明哲', action: '新增菜单项', time: Random.time('HH:mm'), status: 'success', statusLabel: '成功' },
      { user: '苏雨晴', action: '导出日志', time: Random.time('HH:mm'), status: 'success', statusLabel: '成功' },
    ],
  };
}
