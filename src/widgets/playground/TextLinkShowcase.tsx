import { TextLink } from '@/components/TextLink';

export function TextLinkShowcase() {
  return (
    <div className="flex flex-col gap-3">
      <TextLink text="시그널시그널시그널시그널시그널시그널" link="/seed-pool" />
      <TextLink text="더보기" link="/seed-pool" />
    </div>
  );
}
