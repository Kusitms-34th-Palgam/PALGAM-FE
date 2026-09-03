import { PlaygroundSection } from '@/widgets/playground/PlaygroundSection';
import { RadioButtonShowcase } from '@/widgets/playground/RadioButtonShowcase';

export function PlaygroundPage() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <h1 className="text-title-1 font-bold">Component Playground</h1>
      <PlaygroundSection title="RadioButton">
        <RadioButtonShowcase />
      </PlaygroundSection>
    </div>
  );
}
