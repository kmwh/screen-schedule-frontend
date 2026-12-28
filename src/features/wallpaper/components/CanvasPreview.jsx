import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, GripHorizontal, Maximize2, Monitor } from 'lucide-react';
import { calculateWidgetBounds } from '../utils/widgetLayout';
import { CanvasWallpaperContent } from './CanvasWallpaperContent';

const WORKSPACE_BG = {
  light: {
    backgroundColor: '#d9d5cd',
    backgroundImage:
      'radial-gradient(circle at 1px 1px, rgba(50, 44, 36, 0.14) 1px, transparent 0)',
  },
  dark: {
    backgroundColor: '#0e0f13',
    backgroundImage:
      'radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.055) 1px, transparent 0)',
  },
  gray: {
    backgroundColor: '#1a1c23',
    backgroundImage: `
      radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.085) 1px, transparent 0),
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
    const availableWidth = Math.max(rect.width - 72, 200);
    const availableHeight = Math.max(rect.height - 108, 150);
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

        let newPosX =
          rangeX > 0 ? Math.round(((newLeft - ref.marginX) / rangeX) * 100) : 50;
        let newPosY =
          rangeY > 0 ? Math.round(((newTop - ref.marginY) / rangeY) * 100) : 50;

        // Subtle magnetic center snap within ±1%
        if (Math.abs(newPosX - 50) <= 1) newPosX = 50;
        if (Math.abs(newPosY - 50) <= 1) newPosY = 50;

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

  const posX = styleSettings.widgetPosX ?? 50;
  const posY = styleSettings.widgetPosY ?? 50;
  const isCenteredX = isDragging && posX === 50;
  const isCenteredY = isDragging && posY === 50;
  // Keep preview-only overlay handles comfortably readable regardless of canvas zoom/resolution
  const overlayScale = Math.min(3.5, Math.max(baseScale, 0.95 / Math.max(scale, 0.28)));

  return (
    <div className="relative flex-1 h-full min-w-0 bg-[#0b0c0f] flex flex-col overflow-hidden select-none">
      {/* Floating Top-Left Canvas Status Pill (Figma style) */}
      <div className="pointer-events-none absolute top-3.5 left-4 right-4 z-20 flex items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-xl studio-glass text-[11px]">
          <Monitor className="w-3.5 h-3.5 text-[#71cf9d]" />
          <span className="font-mono tabular-nums text-zinc-200 font-medium">
            {canvasWidth} × {canvasHeight}
          </span>
          <span className="text-white/15">·</span>
          <span className="text-zinc-400 hidden sm:inline">
            {isDragging
              ? `위치 X ${posX}% · Y ${posY}%`
              : isResizing
              ? `크기 ${styleSettings.widgetWidth ?? 92}% × ${styleSettings.widgetHeight ?? 84}%`
              : '위젯 드래그로 위치·크기 조절'}
          </span>
        </div>
      </div>

      {/* Main Preview Workspace Container */}
      <div
        ref={containerRef}
        className="flex-1 w-full h-full overflow-auto flex px-8 pt-12 pb-16 relative transition-colors duration-200"
        style={{
          ...(WORKSPACE_BG[previewBgTone] || WORKSPACE_BG.gray),
          backgroundSize: '24px 24px, 120px 120px, 120px 120px',
        }}
      >
        <div
          className="m-auto relative flex-shrink-0 rounded-lg overflow-hidden bg-black transition-[width,height] duration-75 ease-out"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
            boxShadow:
              '0 32px 70px -16px rgba(0, 0, 0, 0.78), 0 12px 28px -8px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.12)',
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

            {/* Preview-only Center Snap Guides (never rendered in ExportCanvas) */}
            {isCenteredX && (
              <div
                className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 pointer-events-none z-20"
                style={{
                  borderLeft: `${Math.max(2, Math.round(2 * baseScale))}px dashed rgba(113, 207, 157, 0.85)`,
                }}
              />
            )}
            {isCenteredY && (
              <div
                className="absolute left-0 right-0 top-1/2 -translate-y-1/2 pointer-events-none z-20"
                style={{
                  borderTop: `${Math.max(2, Math.round(2 * baseScale))}px dashed rgba(113, 207, 157, 0.85)`,
                }}
              />
            )}

            {/* Preview-only Interactive Widget Selection Chrome */}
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
                  className={`absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 rounded-full pointer-events-auto cursor-move transition-all whitespace-nowrap ${
                    isDragging
                      ? 'bg-[#5ea881] text-zinc-950 shadow-xl font-semibold opacity-100'
                      : 'bg-[#13151a]/[0.92] hover:bg-[#1b1f27] text-zinc-200 border border-white/15 opacity-75 hover:opacity-100 shadow-lg'
                  }`}
                  style={{
                    top: `-${Math.round(36 * overlayScale)}px`,
                    height: `${Math.round(28 * overlayScale)}px`,
                    paddingLeft: `${Math.round(12 * overlayScale)}px`,
                    paddingRight: `${Math.round(12 * overlayScale)}px`,
                    gap: `${Math.round(7 * overlayScale)}px`,
                    fontSize: `${Math.round(11.5 * overlayScale)}px`,
                  }}
                  title="드래그하여 위젯 위치를 이동하세요"
                >
                  <GripHorizontal
                    style={{
                      width: `${Math.round(14 * overlayScale)}px`,
                      height: `${Math.round(14 * overlayScale)}px`,
                    }}
                  />
                  <span>위치 이동</span>
                  <span className="font-mono opacity-75">
                    X {posX}% · Y {posY}%
                  </span>
                </div>

                <div
                  className={`absolute inset-0 pointer-events-none rounded-xl transition-all ${
                    isDragging || isResizing
                      ? 'ring-2 ring-[#71cf9d] shadow-[0_0_0_4px_rgba(94,168,129,0.18)]'
                      : 'border border-dashed border-white/25 hover:border-[#71cf9d]/60'
                  }`}
                />

                <div
                  onMouseDown={handleResizeStart}
                  className={`absolute rounded-full pointer-events-auto cursor-nwse-resize flex items-center justify-center transition-all ${
                    isResizing
                      ? 'bg-[#71cf9d] text-zinc-950 scale-125 shadow-xl'
                      : 'bg-[#151820] border-2 border-[#71cf9d] text-[#71cf9d] hover:bg-[#71cf9d] hover:text-zinc-950 hover:scale-110 shadow-lg'
                  }`}
                  style={{
                    bottom: `-${Math.round(13 * overlayScale)}px`,
                    right: `-${Math.round(13 * overlayScale)}px`,
                    width: `${Math.round(26 * overlayScale)}px`,
                    height: `${Math.round(26 * overlayScale)}px`,
                  }}
                  title="모서리를 드래그하여 위젯 크기를 조절하세요"
                >
                  <Maximize2
                    className="rotate-90"
                    style={{
                      width: `${Math.round(12 * overlayScale)}px`,
                      height: `${Math.round(12 * overlayScale)}px`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Bottom-Center Figma Control Dock */}
      <div className="pointer-events-none absolute bottom-4 left-0 right-0 z-20 flex justify-center px-4">
        <div className="pointer-events-auto inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-2xl studio-glass text-xs">
          {/* Backdrop Tone Switcher */}
          <div className="flex items-center gap-0.5 bg-white/[0.04] p-0.5 rounded-xl border border-white/[0.06]">
            {[
              { id: 'gray', label: '슬레이트' },
              { id: 'dark', label: '다크' },
              { id: 'light', label: '라이트' },
            ].map((tone) => (
              <button
                key={tone.id}
                type="button"
                onClick={() => setPreviewBgTone(tone.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] transition-all cursor-pointer ${
                  previewBgTone === tone.id
                    ? 'bg-white/[0.11] text-white font-medium shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title={`작업대 배경 톤: ${tone.label}`}
              >
                {tone.label}
              </button>
            ))}
          </div>

          <div className="w-px h-4 bg-white/[0.1]" />

          {/* Zoom Controls */}
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setZoomMultiplier((z) => Math.max(0.4, Number((z - 0.15).toFixed(2))))}
              className="p-1.5 hover:text-white hover:bg-white/[0.08] rounded-lg text-zinc-400 transition-colors cursor-pointer"
              title="축소"
              aria-label="축소"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            <span className="font-mono tabular-nums text-[11px] px-1.5 min-w-[46px] text-center text-zinc-200 font-medium">
              {Math.round(scale * 100)}%
            </span>

            <button
              type="button"
              onClick={() => setZoomMultiplier((z) => Math.min(2.5, Number((z + 0.15).toFixed(2))))}
              className="p-1.5 hover:text-white hover:bg-white/[0.08] rounded-lg text-zinc-400 transition-colors cursor-pointer"
              title="확대"
              aria-label="확대"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setZoomMultiplier(1)}
              className={`ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] transition-all cursor-pointer ${
                zoomMultiplier === 1
                  ? 'bg-[#5ea881]/[0.18] text-[#71cf9d] font-medium border border-[#5ea881]/30'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.07] border border-transparent'
              }`}
              title="화면 크기에 맞추기"
            >
              <RotateCcw className="w-3 h-3" />
              <span>맞춤</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
