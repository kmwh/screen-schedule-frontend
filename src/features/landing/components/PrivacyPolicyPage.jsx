import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { LegalLayout, LegalSection } from './LegalLayout';

export const PrivacyPolicyPage = ({ onNavigate, onOpenStudio }) => {
  return (
    <LegalLayout
      currentPath="/privacy"
      badge="PRIVACY POLICY"
      title="개인정보처리방침"
      subtitle="DeskCanvas는 이용자의 개인정보를 최우선으로 보호하며, 별도 백엔드 서버에 데이터를 수집·보관하지 않는 클라이언트 중심 원칙으로 운영됩니다."
      effectiveDate="2026년 12월 29일"
      icon={ShieldCheck}
      highlights={[
        'DeskCanvas는 별도의 회원 DB나 백엔드 서버를 운영하지 않으며, 작성한 스케줄·할 일·스타일 설정은 기본적으로 이용자의 브라우저(localStorage)에만 저장됩니다.',
        'Google Drive 클라우드 백업은 이용자가 직접 로그인을 선택한 경우에만 활성화되며, DeskCanvas가 생성한 전용 파일(deskcanvas/deskcanvas_data.json)에만 최소 권한(drive.file)으로 접근합니다.',
        '수신한 Google 사용자 데이터는 제3자 제공, 광고 타겟팅, 데이터 판매 또는 AI/ML 모델 학습에 일절 사용하지 않습니다.',
      ]}
      onNavigate={onNavigate}
      onOpenStudio={onOpenStudio}
    >
      <LegalSection number={1} title="처리하는 개인정보의 항목 및 수집 방법">
        <p>
          DeskCanvas(이하 &ldquo;서비스&rdquo;)는 회원가입 없이 모든 기본 기능을 이용할 수 있습니다. 이용 방식에 따라 처리되는 정보는 다음과 같습니다.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-zinc-200">비로그인(기본) 이용 시:</strong> 어떠한 개인정보도 수집하지 않습니다. 작성하신 주간 스케줄, 할 일 목록, 스타일 설정은 오직 이용자 기기의 브라우저 <code className="font-mono text-zinc-300">localStorage</code>에만 저장됩니다.
          </li>
          <li>
            <strong className="text-zinc-200">Google 계정 연동(선택) 시:</strong> Google Identity Services(OAuth 2.0)를 통해 이용자의 명시적 동의를 거쳐 다음 정보를 브라우저 메모리 및 <code className="font-mono text-zinc-300">localStorage</code>에서 일시적으로 처리합니다.
            <ul className="list-circle pl-5 mt-1 space-y-1 text-zinc-400">
              <li>Google 계정 식별자(sub), 이름, 이메일 주소, 프로필 이미지 URL (<code className="font-mono text-zinc-300">userinfo.profile</code>, <code className="font-mono text-zinc-300">userinfo.email</code>)</li>
              <li>Google Drive 백업용 OAuth 액세스 토큰 및 만료 시각</li>
            </ul>
          </li>
        </ul>
      </LegalSection>

      <LegalSection number={2} title="개인정보 및 Google 사용자 데이터의 이용 목적">
        <p>처리되는 정보는 아래의 단일한 목적 범위 내에서만 사용됩니다.</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>사이드바 및 연동 화면에서 로그인된 계정 상태 표시</li>
          <li>
            이용자가 작성한 스케줄·할 일·스타일 커스텀 설정을 이용자 본인의 Google Drive 내 <code className="font-mono text-zinc-300">deskcanvas/deskcanvas_data.json</code> 파일로 백업 및 복원
          </li>
        </ul>
        <p>
          서비스는 최소 권한 범위인 <code className="font-mono text-zinc-300">https://www.googleapis.com/auth/drive.file</code>만 요청하므로, 이용자 Google Drive에 존재하는 다른 문서·사진·폴더에는 접근하거나 열람·수정·삭제할 수 없습니다.
        </p>
      </LegalSection>

      <LegalSection number={3} title="Google API 서비스 사용자 데이터 정책 준수 (Limited Use)">
        <p>
          DeskCanvas의 Google API로부터 전달받은 정보의 사용 및 타 앱으로의 전송은 제한적 사용(Limited Use) 요건을 포함하여{' '}
          <strong className="text-zinc-200">Google API Services User Data Policy</strong>를 준수합니다.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Google 사용자 데이터를 서비스 외부 서버로 전송·저장하거나 제3자에게 제공·판매하지 않습니다.</li>
          <li>광고 게재, 사용자 프로파일링, 신용 평가 또는 범용 AI/머신러닝 모델 학습 목적으로 사용하지 않습니다.</li>
        </ul>
      </LegalSection>

      <LegalSection number={4} title="보유·이용 기간 및 파기 절차">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-zinc-200">로컬 브라우저 저장 데이터:</strong> 이용자가 사이드바의 [로그아웃] 또는 [데이터 초기화]를 실행하거나 브라우저 캐시·사이트 데이터를 삭제하는 즉시 복구 불가능하게 파기됩니다.
          </li>
          <li>
            <strong className="text-zinc-200">Google Drive 백업 파일:</strong> 이용자 개인의 Google Drive 계정에 보관되며, 이용자는 언제든지 Google Drive의 <code className="font-mono text-zinc-300">deskcanvas</code> 폴더 및 <code className="font-mono text-zinc-300">deskcanvas_data.json</code> 파일을 직접 삭제할 수 있습니다.
          </li>
        </ul>
      </LegalSection>

      <LegalSection number={5} title="이용자의 권리 및 행사 방법">
        <p>이용자는 언제든지 다음과 같은 방법으로 본인의 데이터와 접근 권한을 통제할 수 있습니다.</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>스튜디오 좌측 사이드바에서 [로그아웃]을 클릭해 저장된 OAuth 토큰과 프로필 정보 즉시 삭제</li>
          <li>스튜디오 좌측 사이드바에서 [데이터 초기화]를 클릭해 브라우저 로컬 작업 데이터 초기화</li>
          <li>Google 계정 보안 설정(연결된 앱 및 서비스 관리)에서 DeskCanvas의 Google Drive 접근 권한을 언제든 철회</li>
        </ul>
      </LegalSection>

      <LegalSection number={6} title="개인정보의 안전성 확보 조치">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>모든 서비스 접속 및 Google API 통신은 HTTPS(TLS) 암호화 구간을 통해서만 수행됩니다.</li>
          <li>클라이언트에서 Google 공식 API로 직접 통신하는 Zero-Backend 아키텍처를 채택해 중간 서버 유출 위험을 원천 차단합니다.</li>
          <li>OAuth 액세스 토큰은 제한된 유효 기간을 가지며, 만료 시 자동 검증 및 재인증 절차를 거칩니다.</li>
        </ul>
      </LegalSection>

      <LegalSection number={7} title="개인정보처리방침의 변경">
        <p>
          본 개인정보처리방침은 관련 법령, Google API 정책 또는 서비스 기능 변경에 따라 개정될 수 있으며, 변경 시 본 페이지 상단의 시행일자를 갱신하여 투명하게 고지합니다.
        </p>
      </LegalSection>
    </LegalLayout>
  );
};
