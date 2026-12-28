import React, { useState } from 'react';
import { Sliders, Palette, Layers, LayoutGrid, RotateCcw } from 'lucide-react';
import { ConfirmModal } from '@/shared/components/ConfirmModal';
import { DEFAULT_STYLE_SETTINGS } from '../../constants';
import { ThemeResolutionSection } from './ThemeResolutionSection';
import { BackgroundStyleSection } from './BackgroundStyleSection';
import { CardStyleSection } from './CardStyleSection';
import { HeaderTextSection } from './HeaderTextSection';
import { WidgetLayoutSection } from './WidgetLayoutSection';
import { ModeOptionsSection } from './ModeOptionsSection';

const INSPECTOR_TABS = [
  { id: 'theme', label: '테마·배경', icon: Palette },
  { id: 'style', label: '스타일', icon: Layers },
  { id: 'layout', label: '레이아웃', icon: LayoutGrid },
];

export const StyleControls = ({ mode, styleSettings, setStyleSettings, onNotify }) => {
  const [activeInspectorTab, setActiveInspectorTab] = useState('theme');
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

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

  const handleResetStyles = () => {
    setStyleSettings({ ...DEFAULT_STYLE_SETTINGS });
    onNotify?.({ message: '스타일 설정을 기본값으로 되돌렸습니다.', type: 'info' });
  };

  return (
    <aside className="w-[324px] flex-shrink-0 h-full bg-[#101115] border-r border-white/[0.07] flex flex-col select-none text-xs">
      {/* Inspector Sticky Header */}
      <div className="px-4 pt-3.5 pb-3 border-b border-white/[0.06] bg-[#101115] space-y-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
              <Sliders className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-100 text-[12.5px] leading-none">
                스타일 인스펙터
              </h3>
              <p className="text-[10.5px] text-zinc-500 mt-1">
                실시간 캔버스 커스터마이징
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(true)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10.5px] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] border border-transparent hover:border-white/[0.08] transition-colors cursor-pointer"
            title="스타일 기본값으로 초기화"
          >
            <RotateCcw className="w-3 h-3" />
            <span>기본값</span>
          </button>
        </div>

        {/* Figma-style Segmented Inspector Tabs */}
        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0b0c0f] border border-white/[0.06]"
          role="tablist"
          aria-label="스타일 카테고리"
        >
          {INSPECTOR_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeInspectorTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveInspectorTab(tab.id)}
                className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[11px] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#191c24] text-zinc-100 font-semibold border border-white/[0.09] studio-bevel'
                    : 'text-zinc-500 hover:text-zinc-200 border border-transparent'
                }`}
              >
                <Icon className={`w-3 h-3 flex-shrink-0 ${isActive ? 'text-[#71cf9d]' : ''}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Inspector Tab Content */}
      <div className="p-3.5 space-y-3 flex-1 overflow-y-auto">
        {activeInspectorTab === 'theme' && (
          <>
            <ThemeResolutionSection
              styleSettings={styleSettings}
              onUpdate={update}
              onApplyTheme={handleApplyTheme}
            />
            <BackgroundStyleSection styleSettings={styleSettings} onUpdate={update} />
          </>
        )}

        {activeInspectorTab === 'style' && (
          <>
            <CardStyleSection styleSettings={styleSettings} onUpdate={update} />
            <HeaderTextSection styleSettings={styleSettings} onUpdate={update} />
          </>
        )}

        {activeInspectorTab === 'layout' && (
          <>
            <WidgetLayoutSection styleSettings={styleSettings} onUpdate={update} />
            <ModeOptionsSection mode={mode} styleSettings={styleSettings} onUpdate={update} />
          </>
        )}
      </div>

      <ConfirmModal
        isOpen={isResetConfirmOpen}
        title="스타일 설정 초기화"
        description="배경, 카드 투명도, 서체, 위젯 크기 및 위치 설정을 모두 기본값으로 되돌리시겠습니까? (스케줄·할 일 데이터는 유지됩니다)"
        confirmLabel="기본값 복원"
        tone="default"
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={handleResetStyles}
      />
    </aside>
  );
};
