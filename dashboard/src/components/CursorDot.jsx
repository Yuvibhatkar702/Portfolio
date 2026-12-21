import React, { useEffect, useRef, useState } from 'react';

const CursorDot = () => {
  const dotRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target.closest('a, button, [role="button"], input, textarea');
      setHovering(Boolean(target));
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${
          hovering ? 1.8 : 1
        })`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [visible, hovering]);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`hidden md:block fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#0a0a0a] pointer-events-none z-[200] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
};

export default CursorDot;
