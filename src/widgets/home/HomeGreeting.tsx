import { FoldText } from '@/components/effects/FoldText';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
import { getTimeGreeting } from '@/utils/getTimeGreeting';
import { HomeGreetingSkeleton } from '@/widgets/home/skeleton/HomeGreetingSkeleton';
import { cn } from '@/utils/cn';

type HomeGreetingProps = {
  userName: string;
  newSeedCount: number;
  lastVisitDate: string;
  isLoading?: boolean;
  className?: string;
};

export function HomeGreeting({
  userName,
  newSeedCount,
  lastVisitDate,
  isLoading = false,
  className,
}: HomeGreetingProps) {
  const timeGreeting = getTimeGreeting(new Date());

  if (isLoading) {
    return (
      <HomeGreetingSkeleton
        lastVisitDate={lastVisitDate}
        className={className}
      />
    );
  }

  return (
    <div className={cn('flex w-full items-end justify-between', className)}>
      <div className="text-foreground-normal flex flex-col items-start">
        <p className="text-body-2 w-full">
          <FoldText
            text={`지난 방문 이후 새롭게 주목할 시드가 ${newSeedCount}개 있습니다.`}
            totalDuration={HOME_REVEAL_DURATION}
          />
        </p>
        <p className="text-display-5 w-full">
          <FoldText
            text={`${userName}님, ${timeGreeting}`}
            totalDuration={HOME_REVEAL_DURATION}
          />
        </p>
      </div>
      <p className="text-title-4 text-background-tetiary-darker whitespace-nowrap">
        마지막 방문: {lastVisitDate}
      </p>
    </div>
  );
}
