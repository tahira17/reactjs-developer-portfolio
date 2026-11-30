import { useEffect, useRef } from "react";
// import "./Home.css";

const CodeWave = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width;
    let height;
    let animationFrame;

    const particles = [];
    const particleCount = 750;

    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas.parentElement);

    // Create particles across the entire canvas
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.4,
        speed: Math.random() * 0.35 + 0.1,
        opacity: Math.random() * 0.5 + 0.15,
        offset: Math.random() * Math.PI * 2,
      });
    }

    const codeSymbols = ["<", ">", "/", "{", "}", ";", "=", "()"];

    const floatingSymbols = Array.from({ length: 22 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      symbol: codeSymbols[Math.floor(Math.random() * codeSymbols.length)],
      size: Math.random() * 12 + 10,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random() * 0.2 + 0.08,
    }));

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      time += 0.008;

      // Draw flowing particle waves
      for (let wave = 0; wave < 4; wave++) {
        ctx.beginPath();

        for (let x = 0; x <= width; x += 5) {
          const y =
            height * 0.5 +
            Math.sin(x * 0.003 + time + wave) * 100 +
            Math.cos(x * 0.002 + time * 0.7 + wave) * 55 +
            Math.sin(x * 0.005 - time * 0.5) * 35;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = `rgba(167, 139, 250, ${0.28 - wave * 0.035})`;

        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Draw particles
      particles.forEach((particle) => {
        const waveY =
          height * 0.5 +
          Math.sin(particle.x * 0.003 + time + particle.offset) * 65 +
          Math.cos(particle.x * 0.002 + time) * 35;

        particle.y +=
          (waveY - particle.y) * 0.012 +
          Math.sin(time + particle.offset) * 0.15;

        particle.x += particle.speed;

        if (particle.x > width) {
          particle.x = 0;
          particle.y = Math.random() * height;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(196, 181, 253, ${particle.opacity})`;
        ctx.fill();
      });

      // Draw floating coding symbols
      floatingSymbols.forEach((item) => {
        item.y -= item.speed * 0.025;

        if (item.y < -5) {
          item.y = 105;
        }

        ctx.font = `${item.size}px monospace`;
        ctx.fillStyle = `rgba(167, 139, 250, ${item.opacity})`;

        ctx.fillText(
          item.symbol,
          (item.x / 100) * width,
          (item.y / 100) * height,
        );
      });

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="code-wave">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default CodeWave;
