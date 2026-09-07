import { BadgeDotShowcase } from '@/widgets/playground/BadgeDotShowcase';
import { CheckboxGroupShowcase } from '@/widgets/playground/CheckboxGroupShowcase';
import { CheckboxShowcase } from '@/widgets/playground/CheckboxShowcase';
import { FilterItemShowcase } from '@/widgets/playground/FilterItemShowcase';
import { NavItemShowcase } from '@/widgets/playground/NavItemShowcase';
import { PlaygroundSection } from '@/widgets/playground/PlaygroundSection';
import { ProfileShowcase } from '@/widgets/playground/ProfileShowcase';
import { RadioButtonShowcase } from '@/widgets/playground/RadioButtonShowcase';
import { RadioGroupShowcase } from '@/widgets/playground/RadioGroupShowcase';
import { SideFilterShowcase } from '@/widgets/playground/SideFilterShowcase';
import { SolidButtonShowcase } from '@/widgets/playground/SolidButtonShowcase';
import { TextButtonShowcase } from '@/widgets/playground/TextButtonShowcase';
import { TextFieldShowcase } from '@/widgets/playground/TextFieldShowcase';
import { ToastShowcase } from '@/widgets/playground/ToastShowcase';
import { ToggleButtonShowcase } from '@/widgets/playground/ToggleButtonShowcase';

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
      <PlaygroundSection title="FilterItem">
        <FilterItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SideFilter">
        <SideFilterShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Toast">
        <ToastShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SolidButton">
        <SolidButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="TextButton">
        <TextButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ToggleButton">
        <ToggleButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="BadgeDot">
        <BadgeDotShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Profile">
        <ProfileShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="NavItem">
        <NavItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="TextField">
        <TextFieldShowcase />
      </PlaygroundSection>
    </div>
  );
}
