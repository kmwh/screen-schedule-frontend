import React, { forwardRef } from 'react';
import { CanvasWallpaperContent } from './CanvasWallpaperContent';

/**
 * Off-screen Virtual Canvas dedicated for 1:1 crisp high-resolution PNG export.
 * Rendered at exact monitor pixel width & height without scale distortion.
 */
export const ExportCanvas = forwardRef(
  ({ mode, scheduleData, todoData, styleSettings }, ref) => {
    const width = styleSettings.resolutionWidth || 1920;
    const height = styleSettings.resolutionHeight || 1080;

    return (
      <div
        style={{
          position: 'fixed',
          left: '-99999px',
          top: '-99999px',
          width: `${width}px`,
          height: `${height}px`,
          overflow: 'hidden',
          zIndex: -9999,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <div
          ref={ref}
          style={{
            width: `${width}px`,
            height: `${height}px`,
            overflow: 'hidden',
          }}
        >
          <CanvasWallpaperContent
            mode={mode}
            scheduleData={scheduleData}
            todoData={todoData}
            styleSettings={styleSettings}
            isExport={true}
          />
        </div>
      </div>
    );
  }
);

ExportCanvas.displayName = 'ExportCanvas';
