"use client";

import React, { useEffect, useRef, useState } from "react";

export default function InteractiveCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Mouse coordinates relative to the canvas center
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isHovering: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Grid configuration
    const rows = 24;
    const cols = 24;
    const spacingX = 22;
    const spacingZ = 22;

    // Generate 3D grid particles
    interface Particle {
      x: number; // Current 3D X
      y: number; // Current 3D Y
      z: number; // Current 3D Z
      ox: number; // Base 3D X
      oz: number; // Base 3D Z
      phase: number; // Sine wave offset
    }

    const particles: Particle[] = [];
    
    // Center the grid in 3D space
    const startX = -((cols - 1) * spacingX) / 2;
    const startZ = -((rows - 1) * spacingZ) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = startX + c * spacingX;
        const pz = startZ + r * spacingZ;
        // Phase based on distance from center for radial wave propagation
        const distFromCenter = Math.sqrt(px * px + pz * pz);
        particles.push({
          x: px,
          y: 0,
          z: pz,
          ox: px,
          oz: pz,
          phase: distFromCenter * 0.015,
        });
      }
    }

    // Camera settings
    let rotX = 0.5; // X rotation (pitch)
    let rotY = -0.5; // Y rotation (yaw)
    const focalLength = 350;

    // Resize handler
    const resize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      
      // Device pixel ratio for crisp rendering
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    
    // Resize Observer to handle container resizing dynamically
    const resizeObserver = new ResizeObserver(() => resize());
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Listen to window resize just in case
    window.addEventListener("resize", resize);

    // Mouse handlers on container
    const container = containerRef.current;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - rect.width / 2;
      const mouseY = e.clientY - rect.top - rect.height / 2;
      
      // Target rotation based on mouse position
      mouseRef.current.targetX = (mouseX / (rect.width / 2)) * 0.4;
      mouseRef.current.targetY = -(mouseY / (rect.height / 2)) * 0.4;
      mouseRef.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
      mouseRef.current.isHovering = false;
    };

    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    let time = 0;

    // Render loop
    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Smooth interpolation of camera rotations
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Base yaw/pitch plus mouse offset
      const currentRotX = 0.6 + mouseRef.current.y;
      const currentRotY = -0.55 + mouseRef.current.x;

      const cosX = Math.cos(currentRotX);
      const sinX = Math.sin(currentRotX);
      const cosY = Math.cos(currentRotY);
      const sinY = Math.sin(currentRotY);

      // 3D projections placeholder
      interface ProjectedPoint {
        px: number;
        py: number;
        pz: number;
        scale: number;
        p: Particle;
      }
      const projected: ProjectedPoint[] = [];

      // Calculate particle positions and project them
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        // Base wavy landscape height using compound sine waves
        let waveY = 
          Math.sin(p.phase - time) * 15 +
          Math.cos(p.ox * 0.01 + time) * 10 +
          Math.sin(p.oz * 0.01 + time) * 8;

        // Mouse interaction: push particles up/down when mouse is hovering
        if (mouseRef.current.isHovering) {
          // Unproject mouse coordinates or simply check proximity in local 3D coordinates
          const targetRotY = -0.55 + mouseRef.current.x;
          // Approx mouse position relative to grid center
          const mx = mouseRef.current.targetX * 200;
          const mz = -mouseRef.current.targetY * 200;
          
          const dx = p.ox - mx;
          const dz = p.oz - mz;
          const dist = Math.sqrt(dx * dx + dz * dz);
          if (dist < 100) {
            const factor = (1 - dist / 100);
            waveY += Math.sin(time * 3) * 20 * factor;
          }
        }

        // Apply rotation around Y axis (yaw)
        let rx1 = p.ox * cosY - p.oz * sinY;
        let rz1 = p.ox * sinY + p.oz * cosY;

        // Apply rotation around X axis (pitch)
        let ry2 = waveY * cosX - rz1 * sinX;
        let rz2 = waveY * sinX + rz1 * cosX;

        // Move the scene away from camera
        const sceneDepth = rz2 + 400;

        // Perspective projection
        if (sceneDepth > 50) {
          const scale = focalLength / sceneDepth;
          const projX = width / 2 + rx1 * scale;
          const projY = height / 2.1 + ry2 * scale;

          projected.push({
            px: projX,
            py: projY,
            pz: sceneDepth,
            scale: scale,
            p: p
          });
        }
      }

      // Sort projected points back-to-front (depth buffering) for correct overlap
      projected.sort((a, b) => b.pz - a.pz);

      // Draw grid lines
      // We can draw lines between nodes that are contiguous in cols and rows
      // Map to quickly find projected items by their index in the grid
      const gridMap = new Map<number, ProjectedPoint>();
      for (const pt of projected) {
        // Find index of particle in particles array
        const idx = particles.indexOf(pt.p);
        gridMap.set(idx, pt);
      }

      ctx.lineWidth = 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const currentPt = gridMap.get(idx);
          if (!currentPt) continue;

          // Connect to column right (next column)
          if (c < cols - 1) {
            const rightPt = gridMap.get(idx + 1);
            if (rightPt) {
              const avgDepth = (currentPt.pz + rightPt.pz) / 2;
              const alpha = Math.max(0, 1 - (avgDepth - 200) / 450) * 0.15;
              if (alpha > 0) {
                // Color gradient based on X/Z position
                ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`; // Purple lines
                ctx.beginPath();
                ctx.moveTo(currentPt.px, currentPt.py);
                ctx.lineTo(rightPt.px, rightPt.py);
                ctx.stroke();
              }
            }
          }

          // Connect to row down (next row)
          if (r < rows - 1) {
            const downPt = gridMap.get(idx + cols);
            if (downPt) {
              const avgDepth = (currentPt.pz + downPt.pz) / 2;
              const alpha = Math.max(0, 1 - (avgDepth - 200) / 450) * 0.15;
              if (alpha > 0) {
                ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`; // Cyan lines
                ctx.beginPath();
                ctx.moveTo(currentPt.px, currentPt.py);
                ctx.lineTo(downPt.px, downPt.py);
                ctx.stroke();
              }
            }
          }
        }
      }

      // Draw particles as glowing dots
      for (const pt of projected) {
        // Opacity drops with distance
        const alpha = Math.max(0, 1 - (pt.pz - 200) / 400);
        if (alpha <= 0) continue;

        // Particle size proportional to perspective scale
        const size = Math.max(1, pt.scale * 1.6);

        // Gradient color: Cyan at the front (closer), Purple in the back (further)
        // Depth range is roughly 250 to 550
        const depthFactor = (pt.pz - 250) / 300; // 0 (front) to 1 (back)
        
        let color = "";
        if (depthFactor < 0.4) {
          // Cyan/Blue glow
          color = `rgba(6, 182, 212, ${alpha})`;
        } else if (depthFactor < 0.75) {
          // Violet/Indigo glow
          color = `rgba(99, 102, 241, ${alpha})`;
        } else {
          // Purple glow
          color = `rgba(168, 85, 247, ${alpha * 0.8})`;
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, size, 0, Math.PI * 2);
        ctx.fill();

        // Extra subtle glow for very close particles
        if (depthFactor < 0.25) {
          ctx.fillStyle = `rgba(6, 182, 212, ${alpha * 0.35})`;
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[350px] md:min-h-[450px] overflow-hidden flex items-center justify-center cursor-crosshair"
    >
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-neutral-950/80 pointer-events-none z-10" />
      <canvas
        ref={canvasRef}
        className="block bg-transparent"
      />
    </div>
  );
}
