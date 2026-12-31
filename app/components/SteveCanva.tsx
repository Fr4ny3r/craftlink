"use client";

import { useEffect, useRef } from "react";

export function SteveDiamondSprite({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 96;
    const H = 54;
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    const LOOP = 9.0;
    let rafId = 0;
    let lastTs = 0;
    let t = 0;
    let particles: { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number }[] = [];
    let lastHit = -1;
    let broken = false;

    const spawn = (x: number, y: number, colors: string[], count: number, spd = 1) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = (10 + Math.random() * 24) * spd;
        particles.push({
          x, y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 14,
          life: 0.35 + Math.random() * 0.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() > 0.6 ? 2 : 1,
        });
      }
    };

    const drawGrid = (grid: string[], palette: Record<string, string>, x: number, y: number) => {
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
          const ch = grid[r][c];
          if (ch !== "." && palette[ch]) {
            ctx.fillStyle = palette[ch];
            ctx.fillRect(Math.round(x + c), Math.round(y + r), 1, 1);
          }
        }
      }
    };

    // Cabeza chibi 7x5 fiel a la referencia (pelo oscuro arriba/atrás, ojos 1x1 negros)
    const headGrid = [
      "HHHHHHH",
      "HHSSSSS",
      "HSSBSBS",
      "SSSSSSS",
      "SSSSSSS",
    ];
    const headPal: Record<string, string> = {
      H: "#3d2616",
      S: "#b8825a",
      B: "#0f0f0f",
    };

    // Mena de diamante minimalista 7x6 (vetas cian brillante sobre piedra gris limpia)
    const oreGrid = [
      "GGGGGGG",
      "GGCCGGG",
      "GGGGGCG",
      "GCGGGGB",
      "GGGBBGG",
      "GGGGGGG",
    ];
    const orePal: Record<string, string> = {
      G: "#6e6e6e",
      C: "#00ffff",
      B: "#4af2ff",
    };

    // Diamante minimalista 6x5
    const diamondGrid = [
      "..BB..",
      ".BCCB.",
      "BCCCCB",
      ".BCCB.",
      "..CC..",
    ];
    const diamondPal: Record<string, string> = {
      B: "#4af2ff",
      C: "#00ffff",
    };

    // Pico minimalista 4x4
    const pickGrid = [
      ".II.",
      "I.WI",
      ".W..",
      "W...",
    ];
    const pickPal: Record<string, string> = {
      I: "#cbd5e1",
      W: "#78492a",
    };

    const drawSteve = (x: number, y: number, walk: number, armAngle: number, holdDiamond: boolean, jump: number) => {
      const sx = Math.round(x);
      const sy = Math.round(y - jump);
      const step = Math.sin(walk) > 0 ? 1 : -1;

      // Sombra de contacto mínima
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(sx, Math.round(y + 10), 7, 1);

      // Piernas cortas morado/índigo (1x2 cada una) + botas
      ctx.fillStyle = "#483d8b";
      ctx.fillRect(sx + 1 + (walk !== 0 ? step * 0.5 : 0), sy + 8, 1, 1);
      ctx.fillStyle = "#3a2618";
      ctx.fillRect(sx + 1 + (walk !== 0 ? step * 0.5 : 0), sy + 9, 1, 1);

      ctx.fillStyle = "#5b4ca8";
      ctx.fillRect(sx + 4 - (walk !== 0 ? step * 0.5 : 0), sy + 8, 1, 1);
      ctx.fillStyle = "#3a2618";
      ctx.fillRect(sx + 4 - (walk !== 0 ? step * 0.5 : 0), sy + 9, 1, 1);

      // Torso compacto cian (5x3)
      ctx.fillStyle = "#00b4bd";
      ctx.fillRect(sx + 1, sy + 5, 5, 3);

      // Cabeza grande chibi (7x5)
      drawGrid(headGrid, headPal, sx, sy);

      // Brazo corto cian + pico o diamante
      ctx.save();
      ctx.translate(sx + 5, sy + 6);
      ctx.rotate(holdDiamond ? -1.9 : armAngle);
      ctx.fillStyle = "#009ea6";
      ctx.fillRect(0, 0, 2, 1);
      if (holdDiamond) {
        drawGrid(diamondGrid, diamondPal, 1, -3);
      } else {
        drawGrid(pickGrid, pickPal, 1, -2);
      }
      ctx.restore();
    };

    const tick = (ts: number) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      t += dt;
      if (t >= LOOP) {
        t = 0;
        particles = [];
        lastHit = -1;
        broken = false;
      }

      ctx.clearRect(0, 0, W, H);

      const oreX = 62;
      const oreY = 30;
      const baseY = 26;

      let sx = 16;
      let walk = 0;
      let armAngle = 0;
      let holdDiamond = false;
      let jump = 0;
      let crack = 0;

      if (t < 2.4) {
        sx = 16 + (t / 2.4) * 32;
        walk = t * 12;
        jump = Math.abs(Math.sin(walk)) * 0.8;
      } else if (t < 3.4) {
        sx = 48;
        const p = (t - 2.4) / 1.0;
        jump = Math.sin(p * Math.PI) * 3;
      } else if (t < 6.0) {
        sx = 48;
        const mt = t - 3.4;
        armAngle = -0.7 + Math.sin(mt * 14) * 0.85;
        crack = Math.min(3, Math.floor(mt / 0.65));
        const hit = Math.floor(mt * 2.2);
        if (hit !== lastHit) {
          lastHit = hit;
          spawn(oreX + 3, oreY + 3, ["#6e6e6e", "#00ffff", "#4af2ff"], 5);
        }
      } else {
        sx = 48;
        holdDiamond = true;
        jump = Math.abs(Math.sin((t - 6.0) * 9)) * 3;
        if (!broken) {
          broken = true;
          spawn(oreX + 3, oreY + 3, ["#00ffff", "#4af2ff", "#6e6e6e"], 16, 1.2);
        }
      }

      if (!broken) {
        drawGrid(oreGrid, orePal, oreX, oreY);
        if (crack > 0) {
          ctx.fillStyle = "rgba(15,15,18,0.85)";
          ctx.fillRect(oreX + 3, oreY + 1, 1, 2);
          if (crack > 1) ctx.fillRect(oreX + 2, oreY + 3, 3, 1);
          if (crack > 2) ctx.fillRect(oreX + 4, oreY + 2, 1, 3);
        }
      }

      drawSteve(sx, baseY, walk, armAngle, holdDiamond, jump);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 80 * dt;
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 0.35));
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-auto block bg-transparent ${className}`}
      style={{ imageRendering: "pixelated" }}
    />
  );
}