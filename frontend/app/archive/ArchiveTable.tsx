'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface Project {
  title: string;
  ourRole: string | null;
  client: string | null;
  date: string;
  format: string | null;
  coverHover?: string | null;
  slug: string;
}

const GRID_TEMPLATE =
  '[grid-template-columns:minmax(0,3fr)_minmax(0.5rem,0.5fr)_auto_minmax(0.5rem,0.5fr)_auto] md:[grid-template-columns:minmax(0,1.5fr)_minmax(0.75rem,1.5fr)_minmax(0,1fr)_minmax(0.75rem,1.5fr)_auto_minmax(0.75rem,1.5fr)_auto]';

export default function ArchiveTable({ projects }: { projects: Project[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleRowClick = (slug: string) => {
    router.push(`/project/${slug}`);
  };

  const VIDEO_OFFSET_X = -30;
  const VIDEO_OFFSET_Y = -30;

  const cellClass = 'min-w-0 break-words font-[Helvetica]';

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0d0d0d] overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <div className={`relative z-10 grid w-full px-4 md:px-16 lg:px-24 ${GRID_TEMPLATE}`}>
        {/* Header */}
        <div className={`${cellClass} py-10 font-bold`} style={{ color: '#ffffff' }}>
          Project
        </div>
        <div aria-hidden="true" className="min-w-0" />
        <div className={`${cellClass} hidden py-10 font-bold md:block`} style={{ color: '#ffffff' }}>
          Client
        </div>
        <div aria-hidden="true" className="hidden min-w-0 md:block" />
        <div className={`${cellClass} py-10 text-left font-bold`} style={{ color: '#ffffff' }}>
          Year
        </div>
        <div aria-hidden="true" className="min-w-0" />
        <div className={`${cellClass} py-10 text-left font-bold`} style={{ color: '#ffffff' }}>
          Type
        </div>

        {projects.map((project, index) => {
          const isHovered = hoveredIdx === index;
          const rowStyle = {
            color: '#ffffff',
            textDecoration: isHovered ? ('underline 1px solid white' as const) : ('none' as const),
          };

          return (
            <div
              key={project.slug}
              className="contents cursor-pointer"
              onMouseEnter={() => setHoveredIdx(index)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => handleRowClick(project.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleRowClick(project.slug);
                }
              }}
            >
              <div className={`${cellClass} py-2`} style={rowStyle}>
                {project.title}
              </div>
              <div aria-hidden="true" className="min-w-0" />
              <div className={`${cellClass} hidden py-2 md:block`} style={rowStyle}>
                {project.client || '-'}
              </div>
              <div aria-hidden="true" className="hidden min-w-0 md:block" />
              <div className={`${cellClass} py-2 text-left`} style={rowStyle}>
                {project.date ? new Date(project.date).getFullYear() : '-'}
              </div>
              <div aria-hidden="true" className="min-w-0" />
              <div className={`${cellClass} py-2 text-left`} style={rowStyle}>
                {project.format || '-'}
              </div>
            </div>
          );
        })}
      </div>

      {hoveredIdx !== null && projects[hoveredIdx]?.coverHover && (
        <video
          src={projects[hoveredIdx].coverHover}
          className="pointer-events-none fixed z-20"
          style={{
            left: mousePos.x + VIDEO_OFFSET_X,
            top: mousePos.y + VIDEO_OFFSET_Y,
            width: 'clamp(320px, 40vw, 640px)',
            height: 'clamp(180px, 22.5vw, 360px)',
            objectFit: 'cover',
            mixBlendMode: 'difference',
            opacity: 0.8,
          }}
          autoPlay
          muted
          loop
          playsInline
        />
      )}
    </div>
  );
}
