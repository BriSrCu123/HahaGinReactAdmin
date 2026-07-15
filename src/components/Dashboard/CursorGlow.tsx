import { useEffect, useRef, useState } from 'react';

/**
 * 跟随鼠标的模糊光斑，增强玻璃折射感
 * 仅在其父容器内生效
 */
export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const content = document.querySelector('.admin-content');
    if (!content) return;

    const onMove = (e: Event) => {
      const me = e as MouseEvent;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = content.getBoundingClientRect();
        setPos({ x: me.clientX - rect.left, y: me.clientY - rect.top });
        if (!visible) setVisible(true);
      });
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    content.addEventListener('mousemove', onMove);
    content.addEventListener('mouseleave', onLeave);
    content.addEventListener('mouseenter', onEnter);

    return () => {
      content.removeEventListener('mousemove', onMove);
      content.removeEventListener('mouseleave', onLeave);
      content.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, [visible]);

  return (
    <div
      className="cursor-glow"
      style={{
        opacity: visible ? 1 : 0,
        transform: `translate(${pos.x - 120}px, ${pos.y - 120}px)`,
      }}
    />
  );
}
