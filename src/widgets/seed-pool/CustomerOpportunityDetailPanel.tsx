import InfoIcon from '@/assets/icons/InfoL.svg?react';
import {
  EVIDENCE_SOURCE_TYPES,
  EVIDENCE_SOURCE_TYPE_META,
  type EvidenceSourceType,
} from '@/constants/evidenceSourceType';
import { useDragScroll } from '@/hooks/useDragScroll';
import { formatScore } from '@/utils/formatNumber';
import {
  AxisEvaluationSection,
  type AxisEvaluation,
} from './AxisEvaluationSection';
import { DetailPanelHeader } from './DetailPanelHeader';
import { HashtagList } from './HashtagList';
import {
  RepresentativeEvidenceSection,
  type EvidenceCardItem,
} from './RepresentativeEvidenceSection';

// 고객 기회 상세 화면에만 필요한 값. 점수는 카드와 같아 CustomerOpportunitySummary.score를 받는다
export type CustomerOpportunityDetail = {
  axes: AxisEvaluation[];
  evidence: EvidenceCardItem[];
  /** 출처 종류별 건수. 없으면 칩 행을 숨긴다 */
  sourceCounts?: Record<EvidenceSourceType, number>;
};

type CustomerOpportunityDetailPanelProps = {
  title: string;
  hashtags: string[];
  score: number | null;
  detail: CustomerOpportunityDetail;
  onBack: () => void;
  onClose?: () => void;
};

export function CustomerOpportunityDetailPanel({
  title,
  hashtags,
  score,
  detail,
  onBack,
  onClose,
}: CustomerOpportunityDetailPanelProps) {
  const { axes, evidence, sourceCounts } = detail;
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <div className="flex w-full flex-col gap-7">
      <div className="flex w-full flex-col">
        <DetailPanelHeader
          label="고객 기회 근거"
          onBack={onBack}
          onClose={onClose}
        />
        <div className="border-border-secondary flex w-full flex-col gap-2 border-t pt-4">
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <HashtagList hashtags={hashtags} />
              <p className="text-title-1 text-foreground-normal">{title}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end justify-center gap-1">
              <p className="text-body-4 text-foreground-secondary-lighter">
                고객 기회 근거 점수
              </p>
              <p className="text-heading-3 text-foreground-primary">
                {formatScore(score)}
              </p>
            </div>
          </div>
          {sourceCounts && (
            <div className="flex w-full flex-col gap-3">
              <div
                ref={scrollRef}
                className="flex w-full snap-x snap-mandatory scrollbar-none gap-3 overflow-x-auto"
              >
                {EVIDENCE_SOURCE_TYPES.map((type) => {
                  const { label, Icon } = EVIDENCE_SOURCE_TYPE_META[type];
                  return (
                    <div
                      key={type}
                      className="bg-background-secondary flex w-36 shrink-0 snap-start items-center justify-between rounded px-3 py-2 text-[13px]"
                    >
                      <span className="text-foreground-secondary leading-xl flex items-center gap-1">
                        <Icon aria-hidden="true" className="size-4" />
                        {label}
                      </span>
                      <span className="text-title-6 text-foreground-normal-lighter">
                        {sourceCounts[type]}건
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="text-body-5 text-foreground-tetiary flex items-center gap-1">
                <InfoIcon aria-hidden="true" className="size-4" />
                같은 출처의 재게시물은 한 건으로 계산
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="flex w-full flex-col gap-3">
        <AxisEvaluationSection axes={axes} />
        {evidence.length > 0 && (
          <RepresentativeEvidenceSection items={evidence} />
        )}
      </div>
    </div>
  );
}
