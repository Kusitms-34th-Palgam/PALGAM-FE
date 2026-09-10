import { useState } from 'react';
import type { CommentItem } from '@/widgets/seed-pool/ModalComment';
import { ModalComment } from '@/widgets/seed-pool/ModalComment';

const SAMPLE_COMMENTS: CommentItem[] = [
  {
    id: '1',
    name: '이름1',
    date: '26.08.27',
    content: '남이 쓴 댓글입니다. @이름이름',
    isMine: false,
    isUnread: true,
    url: 'https://example.com',
    linkText: '관련 시그널 보기',
  },
  {
    id: '2',
    name: '이름2',
    date: '26.08.27',
    content: '두 번째 댓글입니다.',
    isMine: false,
  },
  {
    id: '3',
    name: '행복한개발자',
    date: '26.08.27',
    content: '내가 쓴 댓글입니다.',
    isMine: true,
    onDeleteClick: () => alert('삭제 클릭'),
  },
  {
    id: '4',
    name: '이름3',
    date: '26.08.27',
    content: '네 번째 댓글입니다.',
    isMine: false,
  },
  {
    id: '5',
    name: '이름4',
    date: '26.08.27',
    content: '다섯 번째 댓글입니다. 스크롤 확인용.',
    isMine: false,
  },
];

export function ModalCommentShowcase() {
  const [value, setValue] = useState('');
  const [hasNewComment, setHasNewComment] = useState(true);

  return (
    <div className="bg-background-normal-inverse flex flex-col items-start gap-4 p-4">
      <ModalComment
        commentCount={SAMPLE_COMMENTS.length}
        hasNewComment={hasNewComment}
        comments={SAMPLE_COMMENTS}
        value={value}
        onChange={setValue}
        onSubmit={() => alert(`전송: ${value}`)}
        className="max-h-[420px]"
      />
      <button
        type="button"
        onClick={() => setHasNewComment((prev) => !prev)}
        className="text-body-4 text-foreground-normal-reverse w-fit underline"
      >
        BadgeDot 토글 ({hasNewComment ? '표시' : '숨김'})
      </button>
    </div>
  );
}
