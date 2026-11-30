import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Move, Maximize2 } from 'lucide-react';
import { calculateWidgetBounds } from '../utils/widgetLayout';
import { CanvasWallpaperContent } from './CanvasWallpaperContent';

const WORKSPACE_BG = {
  light: {
    backgroundColor: '#dedad2',
    backgroundImage:
      'radial-gradient(circle at 1px 1px, rgba(60, 50, 40, 0.12) 1px, transparent 0)',
  },
  dark: {
    backgroundColor: '#16171b',
    backgroundImage:
      'radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0)',
  },
  gray: {
    backgroundColor: '#23252d',
    backgroundImage: `
      radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.08) 1px, transparent 0),
      linear-gradient(to right, rgba(255, 255, 255, 0.015) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.015) 1px, transparent 1px)
    `,
  },
};

export const CanvasPreview = ({
  mode,
  scheduleData,
  todoData,
  styleSettings,
  setStyleSettings,
}) => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.5);
  const [zoomMultiplier, setZoomMultiplier] = useState(1);
  const [previewBgTone, setPreviewBgTone] = useState('gray');

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStartRef = useRef(null);

  const {
    resolutionWidth: canvasWidth,
    resolutionHeight: canvasHeight,
    baseScale,
    marginX,
    marginY,
    availableW,
    availableH,
    actualWidth,
    actualHeight,
    actualLeft,
    actualTop,
  } = calculateWidgetBounds(styleSettings);

  const calculateScale = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const availableWidth = Math.max(rect.width - 48, 200);
    const availableHeight = Math.max(rect.height - 48, 150);
    const fitScale = Math.min(availableWidth / canvasWidth, availableHeight / canvasHeight);
    setScale(fitScale * zoomMultiplier);
  }, [canvasWidth, canvasHeight, zoomMultiplier]);

  useEffect(() => {
    calculateScale();
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => calculateScale());
    observer.observe(container);
    window.addEventListener('resize', calculateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', calculateScale);
    };
  }, [calculateScale]);

  const scaledWidth = Math.max(Math.round(canvasWidth * scale), 100);
  const scaledHeight = Math.max(Math.round(canvasHeight * scale), 60);

  const handleDragStart = (e) => {
    if (!setStyleSettings) return;
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialLeft: actualLeft,
      initialTop: actualTop,
      availableW,
      availableH,
      actualWidth,
      actualHeight,
      marginX,
      marginY,
      scale,
    };
  };

  const handleResizeStart = (e) => {
    if (!setStyleSettings) return;
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialW: actualWidth,
      initialH: actualHeight,
      availableW,
      availableH,
      scale,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging && dragStartRef.current && setStyleSettings) {
        const ref = dragStartRef.current;
        const deltaX = (e.clientX - ref.startX) / ref.scale;
        const deltaY = (e.clientY - ref.startY) / ref.scale;

        const maxLeft = ref.marginX + ref.availableW - ref.actualWidth;
        const maxTop = ref.marginY + ref.availableH - ref.actualHeight;

        const newLeft = Math.max(ref.marginX, Math.min(maxLeft, ref.initialLeft + deltaX));
        const newTop = Math.max(ref.marginY, Math.min(maxTop, ref.initialTop + deltaY));

        const rangeX = ref.availableW - ref.actualWidth;
        const rangeY = ref.availableH - ref.actualHeight;

        const newPosX =
          rangeX > 0 ? Math.round(((newLeft - ref.marginX) / rangeX) * 100) : 50;
        const newPosY =
          rangeY > 0 ? Math.round(((newTop - ref.marginY) / rangeY) * 100) : 50;

        setStyleSettings((prev) => ({
          ...prev,
          widgetPosX: Math.min(100, Math.max(0, newPosX)),
          widgetPosY: Math.min(100, Math.max(0, newPosY)),
          layoutPreset: 'custom',
        }));
      } else if (isResizing && dragStartRef.current && setStyleSettings) {
        const ref = dragStartRef.current;
        const deltaX = (e.clientX - ref.startX) / ref.scale;
        const deltaY = (e.clientY - ref.startY) / ref.scale;

        const newW = Math.max(ref.availableW * 0.4, Math.min(ref.availableW, ref.initialW + deltaX));
        const newH = Math.max(
          ref.availableH * 0.4,
          Math.min(ref.availableH * 0.96, ref.initialH + deltaY)
        );

        setStyleSettings((prev) => ({
          ...prev,
          widgetWidth: Math.min(100, Math.max(40, Math.round((newW / ref.availableW) * 100))),
          widgetHeight: Math.min(96, Math.max(40, Math.round((newH / ref.availableH) * 100))),
          layoutPreset: 'custom',
        }));
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      dragStartRef.current = null;
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, setStyleSettings]);

  return (
    <div className="relative flex-1 h-full bg-[#0e0f12] flex flex-col overflow-hidden select-none">
      {/* Top Preview Controls Bar */}
      <div className="h-10 px-4 bg-[#111215] border-b border-white/[0.08] flex items-center justify-between text-xs text-zinc-400 z-20 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="font-semibold text-zinc-200">미리보기</span>
          <span className="text-white/10">|</span>
          <span className="font-mono text-[11px] text-zinc-500">
            {canvasWidth} × {canvasHeight}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
            <span className="text-zinc-500 hidden md:inline">배경 톤:</span>
            <div className="flex items-center bg-white/[0.03] border border-white/[0.06] p-0.5 rounded-lg">
              {[
                { id: 'gray', label: '슬레이트 (권장)', short: '슬레이트' },
                { id: 'dark', label: '어둡게', short: '다크' },
                { id: 'light', label: '밝게', short: '라이트' },
              ].map((tone) => (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setPreviewBgTone(tone.id)}
                  className={`px-2 py-0.5 rounded-md text-[10px] transition-colors cursor-pointer ${
                    previewBgTone === tone.id
                      ? 'bg-white/[0.08] text-white font-medium shadow-xs border border-white/[0.1]'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                  title={`미리보기 작업대: ${tone.label}`}
                >
                  {tone.short}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] p-0.5 rounded-lg">
            <button
              type="button"
              onClick={() => setZoomMultiplier((z) => Math.max(0.4, Number((z - 0.15).toFixed(2))))}
              className="p-1 hover:text-white hover:bg-white/[0.06] rounded-md text-zinc-400 transition-colors cursor-pointer"
              title="축소"
            >
              <ZoomOut className="w-3 h-3" />
            </button>

            <span className="font-mono text-[10px] px-1.5 min-w-[44px] text-center text-zinc-200 font-medium">
              {Math.round(scale * 100)}%
            </span>

            <button
              type="button"
              onClick={() => setZoomMultiplier((z) => Math.min(2.5, Number((z + 0.15).toFixed(2))))}
              className="p-1 hover:text-white hover:bg-white/[0.06] rounded-md text-zinc-400 transition-colors cursor-pointer"
              title="확대"
            >
              <ZoomIn className="w-3 h-3" />
            </button>

            <div className="w-[1px] h-3 bg-white/10 mx-0.5" />

            <button
              type="button"
              onClick={() => setZoomMultiplier(1)}
              className={`px-2 py-0.5 rounded-md text-[10px] transition-colors cursor-pointer ${
                zoomMultiplier === 1
                  ? 'bg-white/[0.08] text-white font-medium border border-white/[0.1]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="화면 맞춤"
            >
              <RotateCcw className="w-2.5 h-2.5 inline mr-1" />
              <span>맞춤</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Preview Workspace Container */}
      <div
        ref={containerRef}
        className="flex-1 w-full h-full overflow-auto flex p-6 relative transition-colors duration-200"
        style={{
          ...(WORKSPACE_BG[previewBgTone] || WORKSPACE_BG.gray),
          backgroundSize: '24px 24px, 120px 120px, 120px 120px',
        }}
      >
        <div
          className="m-auto relative flex-shrink-0 rounded-md overflow-hidden bg-black transition-[width,height] duration-75 ease-out"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
            boxShadow:
              '0 30px 60px -12px rgba(0, 0, 0, 0.75), 0 10px 24px -8px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(255, 255, 255, 0.15)',
          }}
        >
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

            {setStyleSettings && (
              <div
                style={{
                  position: 'absolute',
                  left: `${actualLeft}px`,
                  top: `${actualTop}px`,
                  width: `${actualWidth}px`,
                  height: `${actualHeight}px`,
                  pointerEvents: 'none',
                }}
              >
                <div
                  onMouseDown={handleDragStart}
                  className={`absolute -top-7 left-0 right-0 h-6 flex items-center justify-between px-2.5 rounded-t pointer-events-auto cursor-move transition-all ${
                    isDragging
                      ? 'bg-[#5ea881] text-black shadow-lg font-semibold'
                      : 'bg-[#1b1c22]/95 hover:bg-[#252834] text-[#dadde6] border border-white/10 opacity-70 hover:opacity-100 shadow-sm'
                  }`}
                  style={{ fontSize: `${Math.max(10, Math.round(11 * baseScale))}px` }}
                  title="드래그하여 위젯 위치를 원하는 곳으로 이동하세요"
                >
                  <div className="flex items-center gap-1.5 font-medium">
                    <Move className="w-3 h-3 flex-shrink-0" />
                    <span>위치 이동</span>
                    <span className="font-mono text-[9.5px] opacity-75">
                      (X: {styleSettings.widgetPosX ?? 50}%, Y: {styleSettings.widgetPosY ?? 50}%)
                    </span>
                  </div>
                  <span className="font-mono text-[9.5px] opacity-75 hidden sm:inline">
                    크기: {styleSettings.widgetWidth ?? 92}% × {styleSettings.widgetHeight ?? 84}%
                  </span>
                </div>

                <div
                  className={`absolute inset-0 pointer-events-none rounded-xl transition-all ${
                    isDragging || isResizing
                      ? 'ring-2 ring-[#5ea881] ring-offset-2 ring-offset-black/50'
                      : 'border border-dashed border-white/20 hover:border-white/40'
                  }`}
                />

                <div
                  onMouseDown={handleResizeStart}
                  className={`absolute -bottom-3 -right-3 w-6 h-6 rounded-full pointer-events-auto cursor-nwse-resize flex items-center justify-center transition-all ${
                    isResizing
                      ? 'bg-[#5ea881] text-black scale-125 shadow-lg'
                      : 'bg-[#22242e] border-2 border-[#5ea881]/80 text-[#5ea881] hover:bg-[#5ea881] hover:text-black hover:scale-110 shadow-md'
                  }`}
                  title="모서리를 드래그하여 위젯 크기를 조절하세요"
                >
                  <Maximize2 className="w-3 h-3 rotate-90" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
