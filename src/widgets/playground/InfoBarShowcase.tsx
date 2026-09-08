import { InfoBar } from '@/components/InfoBar';

export function InfoBarShowcase() {
  return (
    <div className="flex flex-col gap-3">
      <InfoBar badgeText="공지" text="텍스트텍스트텍스트텍스트텍스트텍스트" />
      <InfoBar badgeText="NEW" text="짧은 텍스트" />
    </div>
  );
}
