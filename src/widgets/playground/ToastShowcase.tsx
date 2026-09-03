import { Toast } from '@/components/Toast';

const MESSAGE = '인사이트 맵에 "1인 가구 니즈"가 생성되었습니다';

export function ToastShowcase() {
  return (
    <div className="bg-background-normal-inverse flex flex-col items-start gap-3 rounded-lg p-6">
      <Toast text={MESSAGE} url="/insight" />
      <Toast text={MESSAGE} />
      <Toast text={MESSAGE} showLeftIcon={false} />
      <Toast text={MESSAGE} url="/insight" showLeftIcon={false} />
    </div>
  );
}
