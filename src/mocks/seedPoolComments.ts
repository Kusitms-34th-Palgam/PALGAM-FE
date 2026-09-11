import type { CommentItem } from '@/widgets/seed-pool/ModalComment';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용.

export const SEED_POOL_MOCK_COMMENTS: CommentItem[] = [
  {
    id: '1',
    name: '이름1',
    date: '26.08.27',
    content: '이 트렌드 관련해서 경쟁사 동향도 같이 보면 좋을 것 같아요.',
    isMine: false,
    isUnread: true,
  },
  {
    id: '2',
    name: '이름2',
    date: '26.08.26',
    content: '기술 성숙도는 충분해 보이는데 제품화 시점이 궁금하네요.',
    isMine: false,
  },
  {
    id: '3',
    name: '행복한개발자',
    date: '26.08.26',
    content: '관련 리서치 링크 첨부합니다. @이름1',
    isMine: true,
    url: 'https://example.com',
    linkText: '관련 리서치 보기',
  },
  {
    id: '4',
    name: '이름3',
    date: '26.08.25',
    content: '장마철 수요 데이터도 같이 확인해보면 좋겠습니다.',
    isMine: false,
    isUnread: true,
  },
  {
    id: '5',
    name: '이름4',
    date: '26.08.24',
    content: '소형 가전 트렌드랑도 연결지점이 있네요.',
    isMine: false,
  },
  {
    id: '6',
    name: '이름5',
    date: '26.08.23',
    content: '경쟁사 N사 제품 스펙 비교표 공유드려요.',
    isMine: false,
  },
  {
    id: '7',
    name: '이름6',
    date: '26.08.22',
    content: '원룸·소형주택 타겟이면 사이즈가 관건일 것 같습니다.',
    isMine: false,
  },
  {
    id: '8',
    name: '행복한개발자',
    date: '26.08.21',
    content: '다음 회의 때 이 시드로 논의해보시죠.',
    isMine: true,
  },
];
