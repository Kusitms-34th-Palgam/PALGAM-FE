import { Dialog } from '@/components/Dialog';

export function DialogShowcase() {
  return (
    <div className="bg-background-normal-inverse flex flex-wrap items-start gap-6 p-4">
      <Dialog
        type="SolidButton"
        title="[이름이름이름]을 삭제할까요?"
        description="삭제된 포지셔닝 맵은 복구할 수 없습니다."
        onClose={() => {}}
        confirmText="삭제"
        onConfirm={() => {}}
      />
      <Dialog
        type="TextButton"
        title="[이름이름이름]을 삭제할까요?"
        description="삭제된 포지셔닝 맵은 복구할 수 없습니다."
        confirmText="확인"
        onConfirm={() => {}}
      />
    </div>
  );
}
