import { TextField } from '@/components/TextField';

const SIZES = ['M', 'S'] as const;
const STATES = ['error', 'select', 'input'] as const;

export function TextFieldShowcase() {
  return (
    <div className="flex flex-col gap-3">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-3">
          <TextField size={size} placeholder="내용을 입력하세요" />
          <TextField
            size={size}
            placeholder="내용을 입력하세요"
            defaultValue="입력된 값"
          />
          <TextField size={size} icon={false} placeholder="내용을 입력하세요" />
          {STATES.map((state) => (
            <TextField
              key={state}
              size={size}
              state={state}
              placeholder="내용을 입력하세요"
            />
          ))}
          <TextField
            size={size}
            state="input"
            passwordToggle
            placeholder="비밀번호를 입력하세요"
          />
          <TextField
            size={size}
            state="error"
            passwordToggle
            placeholder="비밀번호를 입력하세요"
          />
        </div>
      ))}
    </div>
  );
}
