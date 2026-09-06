import { BadgeDot } from '@/components/BadgeDot';

export function BadgeDotShowcase() {
  return (
    <div className="flex items-center gap-6">
      <div className="bg-background-normal-inverse flex items-center gap-4 rounded p-3">
        <BadgeDot color="red" />
        <BadgeDot color="light" />
      </div>
    </div>
  );
}
