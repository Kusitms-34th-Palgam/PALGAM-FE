import ChevronRightIcon from '@/assets/icons/ChevronRightM.svg?react';
import {
  EVIDENCE_SOURCE_TYPE_META,
  type EvidenceSourceType,
} from '@/constants/evidenceSourceType';
import { useDragScroll } from '@/hooks/useDragScroll';

export type EvidenceCardItem = {
  text: string;
  /** 화면 표기 (예: "2026.09.19") */
  date: string | null;
  url: string | null;
  /** 없으면 출처 종류 라벨을 숨긴다 (출처 미상이거나 라벨이 없는 그룹) */
  sourceType?: EvidenceSourceType;
};

type RepresentativeEvidenceSectionProps = {
  items: EvidenceCardItem[];
};

// 응답의 url이 javascript: 등이면 링크로 열지 않는다
const isHttpUrl = (url: string) => /^https?:\/\//i.test(url);

export function RepresentativeEvidenceSection({
  items,
}: RepresentativeEvidenceSectionProps) {
  const scrollRef = useDragScroll<HTMLUListElement>();

  return (
    <section className="bg-background-secondary border-border-secondary flex w-full flex-col gap-3 rounded-lg border px-4 py-3">
      <div className="flex w-full items-center justify-between">
        <h3 className="text-title-3 text-foreground-secondary">대표 근거</h3>
        <p className="text-foreground-secondary-lighter leading-xl text-[13px]">
          총 {items.length}개
        </p>
      </div>
      <ul
        ref={scrollRef}
        className="flex w-full snap-x snap-mandatory scrollbar-none items-start gap-3 overflow-x-auto"
      >
        {items.map(({ text, date, url, sourceType }, index) => {
          const source = sourceType && EVIDENCE_SOURCE_TYPE_META[sourceType];
          return (
            <li
              key={`${index}-${text}`}
              className="bg-background-normal flex w-74 shrink-0 snap-start flex-col gap-2 rounded px-4 py-3"
            >
              <div className="border-background-secondary flex flex-col gap-2 border-b pb-3">
                <div className="leading-xl flex items-center text-[13px]">
                  {source && (
                    <span className="text-foreground-secondary-lighter flex items-center gap-1">
                      <source.Icon aria-hidden="true" className="size-4" />
                      {source.label}
                    </span>
                  )}
                  {date && (
                    <span className="text-foreground-tetiary ml-auto">
                      {date}
                    </span>
                  )}
                </div>
                {/* text-title-4는 15px/1.5 line-height → 3줄 고정 높이는 67.5px */}
                <p className="text-title-4 text-foreground-secondary line-clamp-3 min-h-[67.5px]">
                  {text}
                </p>
              </div>
              {url && isHttpUrl(url) && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-secondary-lighter leading-xl flex items-center justify-between text-[13px]"
                >
                  원문보기
                  <ChevronRightIcon aria-hidden="true" className="size-5" />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
