import type { ComponentType, SVGProps } from 'react';
import BookOpenIcon from '@/assets/icons/BookOpenS.svg?react';
import ChatIcon from '@/assets/icons/ChatS.svg?react';
import FileBankIcon from '@/assets/icons/FileBankS.svg?react';

export const EVIDENCE_SOURCE_TYPES = [
  'community',
  'review',
  'article',
] as const;

export type EvidenceSourceType = (typeof EVIDENCE_SOURCE_TYPES)[number];

export const EVIDENCE_SOURCE_TYPE_META: Record<
  EvidenceSourceType,
  { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }
> = {
  community: { label: '커뮤니티', Icon: ChatIcon },
  review: { label: '사용 후기', Icon: FileBankIcon },
  article: { label: '제품 기사', Icon: BookOpenIcon },
};
