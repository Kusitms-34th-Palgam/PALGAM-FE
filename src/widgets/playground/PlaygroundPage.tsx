import { CheckboxGroupShowcase } from '@/widgets/playground/CheckboxGroupShowcase';
import { CheckboxShowcase } from '@/widgets/playground/CheckboxShowcase';
import { PlaygroundSection } from '@/widgets/playground/PlaygroundSection';
import { RadioButtonShowcase } from '@/widgets/playground/RadioButtonShowcase';
import { RadioGroupShowcase } from '@/widgets/playground/RadioGroupShowcase';
import { ToastShowcase } from '@/widgets/playground/ToastShowcase';

export function PlaygroundPage() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <h1 className="text-title-1 font-bold">Component Playground</h1>
      <PlaygroundSection title="RadioButton">
        <RadioButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="RadioGroup">
        <RadioGroupShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Checkbox">
        <CheckboxShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="CheckboxGroup">
        <CheckboxGroupShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Toast">
        <ToastShowcase />
      </PlaygroundSection>
    </div>
  );
}
