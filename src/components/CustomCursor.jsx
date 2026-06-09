import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    // Hide default browser cursor globally
    const style = document.createElement('style');
    style.innerHTML = `
      * {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX - 5}px, ${clientY - 5}px, 0)`;
      }
      
      if (ringRef.current) {
        ringRef.current.animate(
          {
            transform: `translate3d(${clientX - (isHovered ? 14 : 10)}px, ${clientY - (isHovered ? 14 : 10)}px, 0)`
          },
          { duration: 200, fill: 'forwards' }
        );
      }
      
      if (isHidden) setIsHidden(false);
    };

    // Boom ripple click effect
    const onMouseDown = (e) => {
      const { clientX, clientY } = e;
      const ripple = document.createElement('div');
      ripple.className = 'boom-ripple';
      ripple.style.left = `${clientX}px`;
      ripple.style.top = `${clientY}px`;
      document.body.appendChild(ripple);

      // Remove after animation completes
      setTimeout(() => {
        ripple.remove();
      }, 600);
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const onMouseEnter = () => {
      setIsHidden(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const handleHoverStart = () => setIsHovered(true);
    const handleHoverEnd = () => setIsHovered(false);

    const addHoverListeners = () => {
      const clickables = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .interactive-element');
      clickables.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
      });
    };

    addHoverListeners();
    const intervalId = setInterval(addHoverListeners, 1000);

    return () => {
      style.remove();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      clearInterval(intervalId);
    };
  }, [isHovered, isHidden]);

  if (isHidden) return null;

  return (
    <>
      {/* Sleek solid white ball dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-white rounded-full z-[99999] pointer-events-none transition-colors duration-200 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
      />
      {/* Hover ring (Mint/Green color) */}
      <div
        ref={ringRef}
        style={{
          width: isHovered ? '28px' : '20px',
          height: isHovered ? '28px' : '20px',
        }}
        className={`fixed top-0 left-0 border rounded-full z-[99998] pointer-events-none transition-[width,height,background-color,border-color] duration-300 ease-out ${
          isHovered 
            ? 'border-brandMint bg-brandGreen/25 shadow-[0_0_12px_#00f5d4]' 
            : 'border-white/40 bg-transparent'
        }`}
      />
    </>
  );
};

export default CustomCursor;
