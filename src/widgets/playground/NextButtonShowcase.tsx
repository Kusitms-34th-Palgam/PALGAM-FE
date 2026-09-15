import { NextButton } from '@/components/NextButton';

export function NextButtonShowcase() {
  return (
    <div className="flex items-center gap-3">
      <NextButton />
      <NextButton disabled />
    </div>
  );
}
