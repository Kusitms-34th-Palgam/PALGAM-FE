import { BadgeNumber } from '@/components/BadgeNumber';

const colors = ['Red', 'Neutral'] as const;
const numbers = [5, 42, 999, 1000] as const;

export function BadgeNumberShowcase() {
  return (
    <div className="flex flex-col gap-3">
      {colors.map((color) => (
        <div key={color} className="flex items-center gap-3">
          {numbers.map((number) => (
            <BadgeNumber key={number} number={number} color={color} />
          ))}
        </div>
      ))}
    </div>
  );
}
