import { useCallback, useRef } from 'react';

/**
 * 3D Tilt Effect — 鼠标悬浮时卡片微倾斜
 * 最大倾斜角 3°，perspective 800px，离开平滑回正
 */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 ~ 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const maxTilt = 3;
    el.style.transform = `perspective(800px) rotateX(${-y * maxTilt}deg) rotateY(${x * maxTilt}deg) scale(1.01)`;
  }, []);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
