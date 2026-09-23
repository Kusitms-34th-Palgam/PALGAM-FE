import { CommentCard } from '@/widgets/seed-pool/CommentCard';

export function CommentCardShowcase() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <CommentCard
        name="행복한개발자"
        date="26.08.27"
        content="내가 쓴 댓글입니다. (hover해보세요)"
        isMine
        onDeleteClick={() => alert('삭제 클릭')}
      />
      <CommentCard
        name="이름1"
        date="26.08.27"
        content="남이 쓴 댓글입니다. @이름이름 (hover해보세요)"
        isMine={false}
        onLinkClick={() => alert('블록 상세로 이동')}
        linkText="관련 시그널 보기"
      />
    </div>
  );
}
