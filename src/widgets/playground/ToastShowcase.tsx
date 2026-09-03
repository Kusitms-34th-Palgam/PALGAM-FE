import { useState } from 'react';
import { Toast } from '@/components/Toast';

const MESSAGE = '인사이트 맵에 "1인 가구 니즈"가 생성되었습니다';

export function ToastShowcase() {
  const [hasButton, setHasButton] = useState(true);
  const [showLeftIcon, setShowLeftIcon] = useState(true);

  return (
    <div className="flex items-center gap-6">
      <Toast
        text={MESSAGE}
        url={hasButton ? '/insight' : undefined}
        showLeftIcon={showLeftIcon}
      />
      <span className="text-body-4">
        hasButton={String(hasButton)} / showLeftIcon={String(showLeftIcon)}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setHasButton((prev) => !prev)}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          버튼 토글
        </button>
        <button
          type="button"
          onClick={() => setShowLeftIcon((prev) => !prev)}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          아이콘 토글
        </button>
      </div>
    </div>
  );
}
