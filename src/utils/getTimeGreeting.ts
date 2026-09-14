type TimeGreeting = 'Good Morning!' | 'Good Afternoon!' | 'Good Evening!';

// 아침 06~11시, 점심 12~17시, 저녁 18~05시 기준
export function getTimeGreeting(date: Date): TimeGreeting {
  const hour = date.getHours();
  if (hour >= 6 && hour < 12) return 'Good Morning!';
  if (hour >= 12 && hour < 18) return 'Good Afternoon!';
  return 'Good Evening!';
}
