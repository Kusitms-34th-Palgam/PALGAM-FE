import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App.tsx';
import { useAuthStore } from '@/stores/authStore';

async function enableMocking() {
  // 배포 환경에서도 백엔드 완성 전까지는 MSW로 동작해야 해서 빌드 모드(DEV/PROD)가 아닌 별도 플래그로 제어
  if (import.meta.env.VITE_ENABLE_MSW !== 'true') return;

  const { worker } = await import('./mocks/browser');
  return worker.start({ onUnhandledRequest: 'bypass' });
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

// authStore(persist)의 rehydration이 라우터 beforeLoad보다 늦게 끝나면 accessToken이
// null로 보여 인증 가드가 오판하므로, 렌더링 전에 하이드레이션 완료를 기다린다
// Promise.all은 하나가 reject되면 나머지를 기다리지 않고 즉시 결착돼 하이드레이션 완료 전에 렌더될 수 있으므로 allSettled로 둘 다 끝날 때까지 기다린다
Promise.allSettled([enableMocking(), useAuthStore.persist.rehydrate()])
  .then((results) => {
    results
      .filter((result) => result.status === 'rejected')
      .forEach((result) =>
        console.error('앱 초기화 중 오류가 발생했습니다', result.reason)
      );
  })
  .finally(() => {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  });
