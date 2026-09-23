import { CommentCardRightSidebar } from '@/widgets/seed-pool/CommentCardRightSidebar';
import type { CommentItem } from '@/widgets/seed-pool/ModalComment';

const SAMPLE_COMMENTS: CommentItem[] = [
  {
    id: '1',
    name: '이름1',
    date: '26.08.27',
    content: '남이 쓴 댓글입니다. @이름이름',
    isMine: false,
    onLinkClick: () => alert('블록 상세로 이동'),
    linkText: '1인 가구 반려동물 냄새 관리 제품 반복 구매',
  },
  {
    id: '2',
    name: '행복한개발자',
    date: '26.08.27',
    content: '내가 쓴 댓글입니다.',
    isMine: true,
    onDeleteClick: () => alert('삭제 클릭'),
    onLinkClick: () => alert('블록 상세로 이동'),
    linkText: '시그널 보기',
  },
  {
    id: '3',
    name: '이름2',
    date: '26.08.27',
    content: '세 번째 댓글입니다.',
    isMine: false,
  },
];

export function CommentCardRightSidebarShowcase() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <CommentCardRightSidebar viewType="trendMap" comments={SAMPLE_COMMENTS} />
      <div className="h-[600px] w-[401px]">
        <CommentCardRightSidebar viewType="list" comments={SAMPLE_COMMENTS} />
      </div>
    </div>
  );
}
