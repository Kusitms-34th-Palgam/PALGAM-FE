import { useState } from 'react';
import { CommentCard } from '@/widgets/seed-pool/CommentCard';

export function CommentCardShowcase() {
  const [isUnread, setIsUnread] = useState(true);

  return (
    <div className="grid grid-cols-2 gap-4">
      <CommentCard
        name="행복한개발자"
        date="26.08.27"
        content="내가 쓴 댓글입니다. Card 스타일이에요."
        isMine
        surface="Card"
        onDeleteClick={() => alert('삭제 클릭')}
      />
      <CommentCard
        name="행복한개발자"
        date="26.08.27"
        content="내가 쓴 댓글입니다. Flat 스타일이에요."
        isMine
        surface="Flat"
        onDeleteClick={() => alert('삭제 클릭')}
      />
      <CommentCard
        name="이름1"
        date="26.08.27"
        content="남이 쓴 댓글입니다. Card 스타일이에요. @이름이름"
        isMine={false}
        surface="Card"
        isUnread={isUnread}
        url="https://example.com"
        linkText="관련 시그널 보기"
      />
      <CommentCard
        name="이름1"
        date="26.08.27"
        content="남이 쓴 댓글입니다. Flat 스타일이에요. @이름이름"
        isMine={false}
        surface="Flat"
        isUnread={isUnread}
        url="https://example.com"
        linkText="관련 시그널 보기"
      />
      <button
        type="button"
        onClick={() => setIsUnread((prev) => !prev)}
        className="text-body-4 text-foreground-tetiary col-span-2 w-fit underline"
      >
        BadgeDot 토글 ({isUnread ? '읽지 않음' : '읽음'})
      </button>
    </div>
  );
}
