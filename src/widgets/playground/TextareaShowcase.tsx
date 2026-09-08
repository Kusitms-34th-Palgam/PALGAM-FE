import { useState } from 'react';
import { Textarea } from '@/components/Textarea';

export function TextareaShowcase() {
  const [value, setValue] = useState('');

  return (
    <div className="flex flex-wrap items-start gap-3">
      <Textarea
        label="텍스트"
        maxLength={100}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="내용을 입력하세요"
      />
      <Textarea placeholder="내용을 입력하세요" />
    </div>
  );
}
