import { useState } from 'react';
import { CommentField } from '@/widgets/seed-pool/CommentField';

export function CommentFieldShowcase() {
  const [value, setValue] = useState('');

  return (
    <CommentField
      className="w-76"
      placeholder="내용을 입력하세요"
      value={value}
      onChange={setValue}
      onClick={() => setValue('')}
    />
  );
}
