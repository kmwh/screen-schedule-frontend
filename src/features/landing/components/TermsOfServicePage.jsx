import React from 'react';
import { FileText } from 'lucide-react';
import { LegalLayout, LegalSection } from './LegalLayout';

export const TermsOfServicePage = ({ onNavigate, onOpenStudio }) => {
  return (
    <LegalLayout
      currentPath="/terms"
      badge="TERMS OF SERVICE"
      title="서비스 이용약관"
      subtitle="DeskCanvas 웹 스튜디오 및 부가 기능의 이용 조건, 권리·의무 및 책임 사항을 안내합니다."
      effectiveDate="2026년 12월 29일"
      icon={FileText}
      highlights={[
        'DeskCanvas는 별도 회원가입 없이 무료로 이용할 수 있는 클라이언트 기반 바탕화면 제작 도구입니다.',
        '이용자가 입력한 스케줄·할 일 내용과 이를 통해 생성·다운로드한 PNG 바탕화면 이미지의 권리는 전적으로 이용자에게 귀속됩니다.',
        '데이터는 브라우저 로컬 저장소 또는 이용자가 선택한 개인 Google Drive에 보관되므로 중요한 일정은 주기적으로 백업하는 것을 권장합니다.',
      ]}
      onNavigate={onNavigate}
      onOpenStudio={onOpenStudio}
    >
      <LegalSection number={1} title="목적">
        <p>
          본 약관은 DeskCanvas(이하 &ldquo;서비스&rdquo;)가 제공하는 주간 스케줄·할 일 대시보드 편집 및 고해상도 데스크톱 바탕화면 이미지 생성 서비스의 이용 조건과 절차, 서비스와 이용자 간의 권리·의무 및 책임 사항을 규정함을 목적으로 합니다.
        </p>
      </LegalSection>

      <LegalSection number={2} title="서비스의 내용">
        <p>서비스는 웹 브라우저 환경에서 다음 기능을 제공합니다.</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>멀티 주간 시간표 작성, 4방향 드래그 리사이즈 및 연속 요일 병합 편집</li>
          <li>카테고리 섹션별 할 일 관리, 우선순위 지정 및 진행률 추적</li>
          <li>다크·라이트 테마, 글래스모피즘, 서체, 위젯 배치 커스터마이징 및 16:9 실시간 미리보기</li>
          <li>FHD·QHD·4K UHD 등 선택 해상도 기준 1:1 PNG 바탕화면 이미지 내보내기</li>
          <li>브라우저 로컬 자동 저장 및 이용자 선택에 따른 Google Drive 클라우드 백업·복원</li>
        </ul>
      </LegalSection>

      <LegalSection number={3} title="데이터 저장 및 Google Drive 연동">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            서비스는 이용자의 편의를 위해 작업 내용을 브라우저 <code className="font-mono text-zinc-300">localStorage</code>에 자동 저장합니다. 브라우저 캐시 삭제, 시크릿 모드 종료, 기기 변경 등의 사유로 로컬 데이터가 삭제될 수 있습니다.
          </li>
          <li>
            이용자가 Google Drive 동기화 기능을 사용하는 경우, 데이터는 이용자 본인의 Google Drive 계정(<code className="font-mono text-zinc-300">deskcanvas/deskcanvas_data.json</code>)에 저장되며 Google의 서비스 약관 및 저장 용량 정책이 적용됩니다.
          </li>
        </ul>
      </LegalSection>

      <LegalSection number={4} title="이용자의 의무 및 금지 행위">
        <p>이용자는 서비스를 정상적인 용도로 이용해야 하며, 다음 행위를 해서는 안 됩니다.</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>서비스의 정상적인 운영을 방해하거나 비정상적인 자동화 트래픽을 유발하는 행위</li>
          <li>타인의 Google 계정 또는 인증 정보를 무단으로 도용하여 접근하는 행위</li>
          <li>관련 법령에 위반되거나 제3자의 권리를 침해하는 콘텐츠를 제작·유포하는 행위</li>
        </ul>
      </LegalSection>

      <LegalSection number={5} title="지식재산권 및 생성 콘텐츠의 귀속">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>서비스의 소프트웨어 코드, UI 디자인, 브랜드 명칭 및 로고에 관한 지식재산권은 DeskCanvas에 귀속됩니다.</li>
          <li>이용자가 서비스에 입력한 일정·할 일 데이터와 서비스를 이용해 내보낸 PNG 바탕화면 이미지에 대한 모든 권리는 이용자에게 귀속되며, 이용자는 개인적·업무적 용도로 자유롭게 활용할 수 있습니다.</li>
        </ul>
      </LegalSection>

      <LegalSection number={6} title="서비스 변경·중단 및 면책 조항">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            서비스는 별도 이용 요금 없이 &ldquo;있는 그대로(AS-IS)&rdquo; 제공되며, 기능 개선·점검·운영상 필요에 따라 사전 또는 사후 공지 후 일부 기능이 변경되거나 중단될 수 있습니다.
          </li>
          <li>
            이용자 브라우저 환경 차이, 외부 서비스(Google OAuth/Drive API, 웹폰트 CDN 등)의 장애, 로컬 저장소 초기화로 인해 발생한 데이터 손실이나 간접 손해에 대하여 서비스는 법령상 허용되는 범위 내에서 책임을 지지 않습니다.
          </li>
        </ul>
      </LegalSection>

      <LegalSection number={7} title="약관의 개정 및 준거법">
        <p>
          본 약관은 필요한 경우 관련 법령을 위배하지 않는 범위에서 개정될 수 있으며, 개정된 약관은 본 페이지에 게시한 날로부터 효력이 발생합니다. 본 약관의 해석 및 분쟁에 관해서는 대한민국 법령을 준거법으로 합니다.
        </p>
      </LegalSection>
    </LegalLayout>
  );
};
