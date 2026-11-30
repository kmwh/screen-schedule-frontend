import React from 'react';
import { Sliders } from 'lucide-react';
import { ThemeResolutionSection } from './ThemeResolutionSection';
import { BackgroundStyleSection } from './BackgroundStyleSection';
import { CardStyleSection } from './CardStyleSection';
import { HeaderTextSection } from './HeaderTextSection';
import { WidgetLayoutSection } from './WidgetLayoutSection';
import { ModeOptionsSection } from './ModeOptionsSection';

export const StyleControls = ({ mode, styleSettings, setStyleSettings }) => {
  const update = (patch) => {
    setStyleSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleApplyTheme = (theme) => {
    if (theme === 'dark') {
      update({
        themeMode: 'dark',
        bgType: 'solid',
        bgColor: '#1b2621',
        cardBgColor: '#16211c',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        cardOpacity: 75,
        glassOpacity: 75,
      });
    } else {
      update({
        themeMode: 'light',
        bgType: 'solid',
        bgColor: '#f4efe6',
        cardBgColor: '#fdfbf7',
        borderColor: 'rgba(0, 0, 0, 0.07)',
        cardOpacity: 85,
        glassOpacity: 85,
      });
    }
  };

  return (
    <div className="w-80 h-full bg-[#111215] border-r border-white/[0.08] flex flex-col overflow-y-auto select-none text-xs custom-scrollbar">
      <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between bg-[#111215]/90 backdrop-blur-xs sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
            <Sliders className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-100 text-xs leading-none">스타일 설정</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">테마 및 레이아웃 커스텀</p>
          </div>
        </div>
      </div>

      <div className="p-3 space-y-3 flex-1">
        <ThemeResolutionSection
          styleSettings={styleSettings}
          onUpdate={update}
          onApplyTheme={handleApplyTheme}
        />
        <BackgroundStyleSection styleSettings={styleSettings} onUpdate={update} />
        <CardStyleSection styleSettings={styleSettings} onUpdate={update} />
        <HeaderTextSection styleSettings={styleSettings} onUpdate={update} />
        <WidgetLayoutSection styleSettings={styleSettings} onUpdate={update} />
        <ModeOptionsSection mode={mode} styleSettings={styleSettings} onUpdate={update} />
      </div>
    </div>
  );
};
