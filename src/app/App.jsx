import React, { useState, useCallback, useEffect } from 'react';
import { LandingPage, PrivacyPolicyPage, TermsOfServicePage } from '@/features/landing';
import { usePathname } from './hooks/usePathname';
import { StudioWorkspace } from './components/StudioWorkspace';

const ROUTE_TITLES = {
  '/': 'DeskCanvas - 커스텀 바탕화면 생성기',
  '/app': 'DeskCanvas Studio - 작업 공간',
  '/privacy': '개인정보처리방침 - DeskCanvas',
  '/terms': '서비스 이용약관 - DeskCanvas',
};

export function App() {
  const { pathname, navigate } = usePathname();
  const [requestedMode, setRequestedMode] = useState(null);

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || ROUTE_TITLES['/'];
  }, [pathname]);

  const handleOpenStudio = useCallback(
    (mode = null) => {
      setRequestedMode(mode === 'weekly' || mode === 'todo' ? mode : null);
      navigate('/app');
    },
    [navigate]
  );

  const handleGoHome = useCallback(() => {
    setRequestedMode(null);
    navigate('/');
  }, [navigate]);

  if (pathname === '/app') {
    return (
      <StudioWorkspace
        initialMode={requestedMode}
        onGoHome={handleGoHome}
      />
    );
  }

  if (pathname === '/privacy') {
    return (
      <PrivacyPolicyPage
        onNavigate={navigate}
        onOpenStudio={handleOpenStudio}
      />
    );
  }

  if (pathname === '/terms') {
    return (
      <TermsOfServicePage
        onNavigate={navigate}
        onOpenStudio={handleOpenStudio}
      />
    );
  }

  return (
    <LandingPage
      onNavigate={navigate}
      onOpenStudio={handleOpenStudio}
    />
  );
}

export default App;
