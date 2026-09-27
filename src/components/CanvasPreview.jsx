import React, { useRef, useState, useEffect, useCallback } from 'react';
import { CanvasWallpaperContent } from './CanvasWallpaperContent';
import { ZoomIn, ZoomOut, RotateCcw, Maximize, Eye } from 'lucide-react';

export const CanvasPreview = ({
  mode,
  scheduleData,
  todoData,
  styleSettings,
}) => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.5);
  const [zoomMultiplier, setZoomMultiplier] = useState(1); // 1 = Fit to screen

  const canvasWidth = styleSettings.resolutionWidth || 1920;
  const canvasHeight = styleSettings.resolutionHeight || 1080;

  // Calculate dynamic scale factor so the ENTIRE canvas fits inside the container without any clipping
  const calculateScale = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const containerWidth = rect.width;
    const containerHeight = rect.height;

    // Provide safe margins around the canvas preview for shadow, bezel, and padding
    const marginX = 48;
    const marginY = 48;

    const availableWidth = Math.max(containerWidth - marginX, 200);
    const availableHeight = Math.max(containerHeight - marginY, 150);

    const scaleX = availableWidth / canvasWidth;
    const scaleY = availableHeight / canvasHeight;
    const fitScale = Math.min(scaleX, scaleY);

    setScale(fitScale * zoomMultiplier);
  }, [canvasWidth, canvasHeight, zoomMultiplier]);

  useEffect(() => {
    calculateScale();

    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      calculateScale();
    });
    observer.observe(container);

    window.addEventListener('resize', calculateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', calculateScale);
    };
  }, [calculateScale]);

  // Scaled dimensions of the outer bounding box
  const scaledWidth = Math.max(Math.round(canvasWidth * scale), 100);
  const scaledHeight = Math.max(Math.round(canvasHeight * scale), 60);

  return (
    <div className="relative flex-1 h-full bg-[#09090c] flex flex-col overflow-hidden select-none">
      {/* Top Preview Controls Bar */}
      <div className="h-11 px-4 bg-[#121215] border-b border-[#27272a] flex items-center justify-between text-xs text-zinc-300 z-20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50 animate-pulse" />
            <span className="font-semibold text-white tracking-tight">
              실시간 바탕화면 프리뷰
            </span>
          </div>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <div className="hidden sm:flex items-center gap-2 text-zinc-400 font-mono text-[11px]">
            <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700/60 text-zinc-300">
              {canvasWidth} × {canvasHeight}
            </span>
            <span className="text-zinc-500">
              ({(canvasWidth / canvasHeight).toFixed(2)}:1 비율)
            </span>
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 bg-zinc-900/90 border border-zinc-800 p-0.5 rounded-lg">
          <button
            onClick={() => setZoomMultiplier((z) => Math.max(0.4, Number((z - 0.15).toFixed(2))))}
            className="p-1 hover:text-white hover:bg-zinc-800 rounded text-zinc-400 transition-colors"
            title="축소"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="font-mono text-[11px] px-2 py-0.5 min-w-[52px] text-center font-semibold text-blue-400">
            {Math.round(scale * 100)}%
          </span>

          <button
            onClick={() => setZoomMultiplier((z) => Math.min(2.5, Number((z + 0.15).toFixed(2))))}
            className="p-1 hover:text-white hover:bg-zinc-800 rounded text-zinc-400 transition-colors"
            title="확대"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <div className="w-[1px] h-3.5 bg-zinc-700 mx-0.5" />

          <button
            onClick={() => setZoomMultiplier(1)}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
              zoomMultiplier === 1
                ? 'bg-blue-600 text-white'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
            title="화면 크기에 정확히 맞추기 (잘림 방지)"
          >
            <RotateCcw className="w-3 h-3" />
            <span>화면맞춤</span>
          </button>
        </div>
      </div>

      {/* Main Preview Container */}
      <div
        ref={containerRef}
        className="flex-1 w-full h-full overflow-auto flex p-6 relative"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.08) 1px, transparent 0),
            linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px, 120px 120px, 120px 120px',
        }}
      >
        {/* Outer Box: Layout dimensions match EXACT scaled pixel size */}
        {/* This completely prevents flexbox overflow clipping and negative scroll offsets */}
        <div
          className="m-auto relative flex-shrink-0 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.12)] rounded-lg overflow-hidden bg-black transition-[width,height] duration-75 ease-out"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
          }}
        >
          {/* Inner Canvas: Exact 1:1 original physical canvas dimensions */}
          {/* Transformed from (0,0) top-left origin to seamlessly fill the outer box */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${canvasWidth}px`,
              height: `${canvasHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <CanvasWallpaperContent
              mode={mode}
              scheduleData={scheduleData}
              todoData={todoData}
              styleSettings={styleSettings}
              isExport={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
