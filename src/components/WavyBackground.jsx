import React, { useEffect, useRef } from 'react';

const WavyBackground = ({ isDarkMode, slideIndex }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const offsetRef = useRef(0);
  const targetOffsetRef = useRef(0);

  // Sync slideIndex to target parallax offset
  useEffect(() => {
    targetOffsetRef.current = (slideIndex || 0) * 120;
  }, [slideIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track mouse position with interpolation (inertia)
    const handleMouseMove = (e) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Node particle network configurations
    const particleCount = 50;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1,
      });
    }

    // Animation cycle
    let phase = 0;
    const draw = () => {
      phase += 0.0035; // Base animation speed

      // Smooth mouse interpolation
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Smooth slide offset interpolation
      offsetRef.current += (targetOffsetRef.current - offsetRef.current) * 0.06;
      const currentOffset = offsetRef.current;

      // Dynamic colors based on theme (Emerald/Mint theme)
      const greenColor = isDarkMode ? '16, 185, 129' : '5, 150, 105'; // emerald
      const secondaryColor = isDarkMode ? '0, 245, 212' : '0, 190, 165'; // mint
      const whiteColor = isDarkMode ? '255, 255, 255' : '15, 15, 15';

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw dynamic drifting technical background grid
      const gridSpacing = 48;
      const gridOffsetX = (phase * 10 + mouse.x * 0.03) % gridSpacing;
      const gridOffsetY = (phase * 10 - currentOffset * 0.2 + mouse.y * 0.03) % gridSpacing;

      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = isDarkMode ? `rgba(${greenColor}, 0.035)` : `rgba(${greenColor}, 0.02)`;
      ctx.lineWidth = 0.5;

      for (let x = gridOffsetX; x < canvas.width; x += gridSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
      }
      for (let y = gridOffsetY; y < canvas.height; y += gridSpacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
      }
      ctx.stroke();
      ctx.restore();

      // 2. Draw glowing ambient light circles tracking mouse
      const gradient = ctx.createRadialGradient(
        mouse.x, mouse.y, 10,
        mouse.x, mouse.y, 450
      );
      gradient.addColorStop(0, `rgba(${greenColor}, ${isDarkMode ? 0.06 : 0.035})`);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 3. Draw rotating concentric circles (Iron Man HUD inspired) in background
      const centerX = canvas.width * 0.78;
      const centerY = canvas.height * 0.35 + currentOffset * 0.12; 
      ctx.save();
      ctx.translate(centerX, centerY);

      // Draw 3 layers of rotating circles
      const circleLayers = [
        { r: 160, speed: phase * 0.5, dash: [4, 8], color: `rgba(${greenColor}, 0.12)` },
        { r: 240, speed: -phase * 0.3, dash: [10, 15], color: `rgba(${whiteColor}, 0.05)` },
        { r: 320, speed: phase * 0.2, dash: [20, 20, 4, 20], color: `rgba(${greenColor}, 0.07)` }
      ];

      circleLayers.forEach(layer => {
        ctx.beginPath();
        ctx.arc(0, 0, layer.r, 0, Math.PI * 2);
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = 1;
        ctx.setLineDash(layer.dash);
        ctx.save();
        ctx.rotate(layer.speed);
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
      ctx.setLineDash([]); // Reset dash

      // 4. Draw 7 rolling sine waves (Breathe & wave effect)
      const waveCount = 7;
      const baseAmplitude = 30;
      const spacingY = 18;

      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        
        const wPhase = phase * (1.1 + w * 0.1) + w * 2.5;
        const wFreq = 0.0012 + (w * 0.00025);
        const wAmp = baseAmplitude + Math.sin(phase * 1.8 + w) * 10 + (currentOffset * 0.03);
        const waveBaseY = canvas.height * 0.74 + (w * spacingY) - currentOffset * 0.25;

        const alpha = (0.24 - (w * 0.032)).toFixed(3);
        const grad = ctx.createLinearGradient(0, waveBaseY - 100, canvas.width, waveBaseY + 100);
        if (w % 2 === 0) {
          grad.addColorStop(0, `rgba(${greenColor}, ${alpha})`);
          grad.addColorStop(0.5, `rgba(${secondaryColor}, ${alpha * 1.4})`);
          grad.addColorStop(1, `rgba(${greenColor}, 0)`);
        } else {
          grad.addColorStop(0, `rgba(${whiteColor}, ${alpha * 0.6})`);
          grad.addColorStop(0.5, `rgba(${greenColor}, ${alpha})`);
          grad.addColorStop(1, `rgba(${whiteColor}, 0)`);
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = w === waveCount - 1 ? 2.2 : 1.1;

        for (let x = 0; x <= canvas.width; x += 12) {
          const dx = x - mouse.x;
          const dy = waveBaseY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const mouseEffect = dist < 220 ? (220 - dist) * 0.12 * Math.sin(phase * 4.5) : 0;

          const y = waveBaseY + Math.sin(x * wFreq + wPhase) * wAmp + mouseEffect;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // 5. Draw interactive neural AI node network
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap boundaries
        if (p.x < 0) p.x += canvas.width;
        if (p.x > canvas.width) p.x -= canvas.width;
        if (p.y < 0) p.y += canvas.height;
        if (p.y > canvas.height) p.y -= canvas.height;

        const py = ((p.y - currentOffset * 0.12) % canvas.height + canvas.height) % canvas.height;

        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = py - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          p.x += (dx / dist) * 0.5;
          p.y += (dy / dist) * 0.5;
        }

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? `rgba(${secondaryColor}, 0.45)` : `rgba(${whiteColor}, 0.25)`;
        ctx.fill();

        // Connect nodes
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const p2y = ((p2.y - currentOffset * 0.12) % canvas.height + canvas.height) % canvas.height;

          const distNodes = Math.sqrt(
            Math.pow(p.x - p2.x, 2) + Math.pow(py - p2y, 2)
          );

          if (distNodes < 110 && Math.abs(py - p2y) < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, py);
            ctx.lineTo(p2.x, p2y);
            const lineAlpha = (1 - (distNodes / 110)) * 0.12;
            ctx.strokeStyle = `rgba(${secondaryColor}, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDarkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none transition-colors duration-300"
    />
  );
};

export default WavyBackground;
