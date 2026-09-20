import type {
  SavedMapItem,
  SelectedBlockItem,
} from '@/widgets/seed-pool/positioning/PositioningMapLeftSidebar';
import { PositioningMapLeftSidebar } from '@/widgets/seed-pool/positioning/PositioningMapLeftSidebar';
import { useState } from 'react';

const HASHTAGS = ['모바일 앱 연동', '음성 인식 지원', '자동 조명 조절'];

const SAMPLE_SIGNALS_BY_DIVISION = {
  KITCHEN_SOLUTION: ['신호1'],
  LIVING_SOLUTION: ['신호2', '신호3', '신호4'],
  COMPONENT_SOLUTION: ['신호5', '신호6', '신호7'],
  BUILTIN_COOKING: ['신호8', '신호9'],
};

const SELECTED_BLOCKS: SelectedBlockItem[] = [
  {
    id: '1',
    title: '자동 커튼 시스템',
    hashtags: HASHTAGS,
    score: 82,
    businessDivision: 'LIVING_SOLUTION',
  },
  {
    id: '2',
    title: '지능형 교통 시스템',
    hashtags: HASHTAGS,
    score: 82,
    businessDivision: 'LIVING_SOLUTION',
  },
  {
    id: '3',
    title: '자동 커튼 시스템',
    hashtags: HASHTAGS,
    score: 82,
    businessDivision: 'KITCHEN_SOLUTION',
  },
  {
    id: '4',
    title: '자동 커튼 시스템',
    hashtags: HASHTAGS,
    score: 82,
    businessDivision: 'COMPONENT_SOLUTION',
  },
];

const RECENT_BLOCKS: SelectedBlockItem[] = [
  {
    id: '5',
    title: '자동 커튼 시스템',
    hashtags: HASHTAGS,
    score: 82,
    businessDivision: 'LIVING_SOLUTION',
  },
  {
    id: '6',
    title: '자동 커튼 시스템',
    hashtags: HASHTAGS,
    score: 82,
    businessDivision: 'KITCHEN_SOLUTION',
  },
  {
    id: '7',
    title: '자동 커튼 시스템',
    hashtags: HASHTAGS,
    score: 82,
    businessDivision: 'COMPONENT_SOLUTION',
  },
  {
    id: '8',
    title: '스마트 냉장고',
    hashtags: ['재료 관리 시스템', '자동 쇼핑 리스트 생성', '에너지 절약 모드'],
    score: 82,
    businessDivision: 'LIVING_SOLUTION',
  },
  {
    id: '9',
    title: '지능형 교통 시스템',
    hashtags: ['실시간 교통 데이터', '주차 관리 솔루션', '환경 감지 센서'],
    score: 82,
    businessDivision: 'BUILTIN_COOKING',
  },
];

const SAVED_MAPS_BASE: Omit<SavedMapItem, 'selected' | 'onClick'>[] = [
  {
    id: '1',
    title: '09051230 포지셔닝 맵',
    date: '2026.09.03',
    signal: 9,
    signalsByDivision: SAMPLE_SIGNALS_BY_DIVISION,
    onDetailClick: () => alert('자세히 클릭'),
    onCopyClick: () => alert('복사 클릭'),
    onDeleteClick: () => alert('삭제 클릭'),
  },
  {
    id: '2',
    title: '09051230 포지셔닝 맵',
    date: '2026.09.03',
    signal: 9,
    signalsByDivision: SAMPLE_SIGNALS_BY_DIVISION,
    onDetailClick: () => alert('자세히 클릭'),
    onCopyClick: () => alert('복사 클릭'),
    onDeleteClick: () => alert('삭제 클릭'),
  },
  {
    id: '3',
    title: '09051230 포지셔닝 맵',
    date: '2026.09.03',
    signal: 9,
    signalsByDivision: SAMPLE_SIGNALS_BY_DIVISION,
    onDetailClick: () => alert('자세히 클릭'),
    onCopyClick: () => alert('복사 클릭'),
    onDeleteClick: () => alert('삭제 클릭'),
  },
  {
    id: '4',
    title: '09051230 포지셔닝 맵',
    date: '2026.09.03',
    signal: 9,
    signalsByDivision: SAMPLE_SIGNALS_BY_DIVISION,
    onDetailClick: () => alert('자세히 클릭'),
    onCopyClick: () => alert('복사 클릭'),
    onDeleteClick: () => alert('삭제 클릭'),
  },
];

export function PositioningMapLeftSidebarShowcase() {
  const [selectedMapId, setSelectedMapId] = useState('1');
  const savedMaps: SavedMapItem[] = SAVED_MAPS_BASE.map((item) => ({
    ...item,
    selected: item.id === selectedMapId,
    onClick: () => setSelectedMapId(item.id),
  }));

  return (
    <div className="flex gap-4">
      <div className="h-237.5 w-109.5">
        <PositioningMapLeftSidebar onClose={() => {}} signalPath="/seed-pool" />
      </div>
      <div className="h-237.5 w-109.5">
        <PositioningMapLeftSidebar
          onClose={() => {}}
          selectedBlocks={SELECTED_BLOCKS}
          recentBlocks={RECENT_BLOCKS}
          savedMaps={savedMaps}
          signalPath="/seed-pool"
        />
      </div>
    </div>
  );
}
