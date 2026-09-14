import { getTimeGreeting } from '@/utils/getTimeGreeting';
import { cn } from '@/utils/cn';

type HomeGreetingProps = {
  userName: string;
  newSeedCount: number;
  lastVisitDate: string;
  className?: string;
};

export function HomeGreeting({
  userName,
  newSeedCount,
  lastVisitDate,
  className,
}: HomeGreetingProps) {
  const timeGreeting = getTimeGreeting(new Date());

  return (
    <div className={cn('flex w-full items-end justify-between', className)}>
      <div className="text-foreground-normal flex flex-col items-start">
        <p className="text-body-2 w-full">
          지난 방문 이후 새롭게 주목할 시드가 {newSeedCount}개 있습니다.
        </p>
        <p className="text-display-5 w-full">
          {userName}님, {timeGreeting}
        </p>
      </div>
      <p className="text-title-4 text-background-tetiary-darker whitespace-nowrap">
        마지막 방문: {lastVisitDate}
      </p>
    </div>
  );
}
