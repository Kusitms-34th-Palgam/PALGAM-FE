import LayersIcon from '@/assets/icons/LayersS.svg?react';
import ListIcon from '@/assets/icons/ListS.svg?react';
import SettingsIcon from '@/assets/icons/SettingsL.svg?react';
import StarIcon from '@/assets/icons/StarS.svg?react';
import UserIcon from '@/assets/icons/UserL.svg?react';
import { useDragScroll } from '@/hooks/useDragScroll';
import type { LgOpportunity } from '@/types/blocks/blockDetail';
import { cn } from '@/utils/cn';
import { formatScore } from '@/utils/formatNumber';
import { DetailPanelHeader } from './DetailPanelHeader';
import { HashtagList } from './HashtagList';
import type { LgOpportunitySummary } from './LgOpportunityCard';

// LG 기회도 상세 화면에만 필요한 값. 카드와 겹치는 점수는 LgOpportunitySummary로 받는다
export type LgOpportunityDetail = Pick<
  LgOpportunity,
  | 'customerTask'
  | 'business'
  | 'relatedProducts'
  | 'relatedTechnologies'
  | 'internalChecks'
>;

type LgOpportunityDetailPanelProps = {
  title: string;
  hashtags: string[];
  lgOpportunity: LgOpportunitySummary;
  detail: LgOpportunityDetail;
  onBack: () => void;
  onClose?: () => void;
};

// 백엔드는 항목 코드(type)만 주고 라벨은 안 준다 — 라벨·아이콘 모두 프론트가 관리.
// 모르는 코드는 아이콘 없이 코드 문자열 그대로 보여준다.
const INTERNAL_CHECK_ICONS: Partial<Record<string, typeof UserIcon>> = {
  TARGET_CUSTOMER: UserIcon,
  SALES_CHANNEL: LayersIcon,
  COST_STRUCTURE: StarIcon,
  DEVELOPMENT_EFFORT: SettingsIcon,
  STRATEGIC_PRIORITY: ListIcon,
};

const INTERNAL_CHECK_LABELS: Partial<Record<string, string>> = {
  TARGET_CUSTOMER: '목표 고객',
  SALES_CHANNEL: '판매 채널',
  COST_STRUCTURE: '예상 원가',
  DEVELOPMENT_EFFORT: '개발 기간',
  STRATEGIC_PRIORITY: '전략 우선순위',
};

export function LgOpportunityDetailPanel({
  title,
  hashtags,
  lgOpportunity,
  detail,
  onBack,
  onClose,
}: LgOpportunityDetailPanelProps) {
  const scrollRef = useDragScroll<HTMLDivElement>();
  const fitItems = [
    { label: '기술 접점', score: lgOpportunity.technologyFit },
    { label: '고객 · 채널 접점', score: lgOpportunity.customerChannelFit },
    { label: '포트폴리오 접점', score: lgOpportunity.portfolioFit },
  ];
  const internalCheckItems = (detail.internalChecks ?? []).map(({ type }) => ({
    key: type,
    Icon: INTERNAL_CHECK_ICONS[type],
    label: INTERNAL_CHECK_LABELS[type] ?? type,
  }));
  const holdingItems = [
    { label: '관련 사업', value: detail.business, fixed: true },
    {
      label: '관련 LG 제품',
      value: detail.relatedProducts.map((product) => product.name).join(', '),
    },
    {
      label: '관련 기술',
      value: detail.relatedTechnologies
        .map((technology) => technology.name)
        .join(', '),
    },
  ];

  return (
    <div className="flex w-full flex-col gap-7">
      <div className="flex w-full flex-col">
        <DetailPanelHeader
          label="LG 기회도"
          onBack={onBack}
          onClose={onClose}
        />
        <div className="border-border-secondary flex w-full flex-col gap-3 border-t pt-4">
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <HashtagList hashtags={hashtags} />
              <p className="text-title-1 text-foreground-normal">{title}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end justify-center gap-1">
              <p className="text-body-4 text-foreground-secondary-lighter">
                LG 기회도 점수
              </p>
              <p className="text-heading-3 text-foreground-primary">
                {formatScore(lgOpportunity.score)}
              </p>
            </div>
          </div>
          <div className="flex w-full items-start gap-2">
            {fitItems.map(({ label, score }) => (
              <div
                key={label}
                className="bg-background-secondary flex min-w-0 flex-1 flex-col justify-center gap-0.75 rounded px-4 py-3"
              >
                <p className="text-body-4 text-foreground-tetiary">{label}</p>
                <p className="text-title-4 text-foreground-primary-darker whitespace-nowrap">
                  {formatScore(score)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-col gap-0.75">
          <h3 className="text-title-2 text-foreground-secondary">
            기회 배경 및 시장 진단
          </h3>
          {detail.customerTask && (
            <p className="text-title-4 text-foreground-primary">
              {detail.customerTask}
            </p>
          )}
        </div>
        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-col gap-3">
            <div className="flex w-full items-center justify-between">
              <h4 className="text-title-5 text-foreground-normal">
                LG 보유 기술 · 제품
              </h4>
              <p className="text-foreground-secondary-lighter leading-xl text-[13px]">
                유사 기능 제품 {detail.relatedProducts.length}개 확인
              </p>
            </div>
            <div className="flex w-full items-stretch gap-2">
              {holdingItems.map(({ label, value, fixed }) => (
                <div
                  key={label}
                  className={cn(
                    'bg-background-secondary flex flex-col justify-start gap-1 rounded px-2 py-3',
                    fixed ? 'shrink-0' : 'min-w-0 flex-1'
                  )}
                >
                  <p className="text-foreground-tetiary leading-xl text-[13px]">
                    {label}
                  </p>
                  <p className="text-body-4 text-foreground-normal-lighter">
                    {value || '-'}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {internalCheckItems.length > 0 && (
            <div className="flex w-full flex-col gap-3">
              <h4 className="text-title-4 text-foreground-secondary">
                내부 확인 항목
              </h4>
              <div
                ref={scrollRef}
                className="flex w-full snap-x snap-mandatory scrollbar-none items-start gap-2 overflow-x-auto"
              >
                {internalCheckItems.map(({ key, label, Icon }) => (
                  <div
                    key={key}
                    className="bg-background-secondary flex shrink-0 snap-start items-center gap-1 rounded py-3 pr-2.5 pl-2"
                  >
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        className="text-foreground-secondary-lighter size-4 shrink-0"
                      />
                    )}
                    <span className="text-foreground-secondary leading-xl text-[13px] whitespace-nowrap">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
