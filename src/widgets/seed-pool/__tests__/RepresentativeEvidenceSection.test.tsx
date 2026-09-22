import { render, screen } from '@testing-library/react';
import {
  RepresentativeEvidenceSection,
  type EvidenceCardItem,
} from '@/widgets/seed-pool/RepresentativeEvidenceSection';

const items: EvidenceCardItem[] = [
  {
    text: '젖은 운동화가 하루 만에 마르지 않아 냄새가 난다.',
    date: '2026.09.19',
    url: 'https://example.com/evidence/1',
    sourceType: 'community',
  },
  {
    text: '흡착 스티머 후기',
    date: '2026.09.18',
    url: 'https://example.com/evidence/2',
  },
];

describe('RepresentativeEvidenceSection', () => {
  it('"총 N개"와 카드별 본문·날짜를 표시한다', () => {
    render(<RepresentativeEvidenceSection items={items} />);

    expect(screen.getByText('대표 근거')).toBeInTheDocument();
    expect(screen.getByText('총 2개')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(
      screen.getByText('젖은 운동화가 하루 만에 마르지 않아 냄새가 난다.')
    ).toBeInTheDocument();
    expect(screen.getByText('2026.09.19')).toBeInTheDocument();
  });

  it('원문보기 링크는 url로 새 탭에서 열린다', () => {
    render(<RepresentativeEvidenceSection items={items} />);

    const [first] = screen.getAllByRole('link', { name: '원문보기' });
    expect(first).toHaveAttribute('href', 'https://example.com/evidence/1');
    expect(first).toHaveAttribute('target', '_blank');
    expect(first).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('url이 null이거나 http(s)가 아니면(javascript:) 원문보기 링크를 렌더하지 않는다', () => {
    render(
      <RepresentativeEvidenceSection
        items={[
          { text: '근거 A', date: null, url: null },
          { text: '근거 B', date: null, url: 'javascript:alert(1)' },
        ]}
      />
    );

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByText('원문보기')).not.toBeInTheDocument();
  });

  it('sourceType이 있으면 출처 라벨을 표시하고, 없으면 라벨 없이 날짜만 표시한다', () => {
    render(<RepresentativeEvidenceSection items={items} />);

    expect(screen.getAllByText('커뮤니티')).toHaveLength(1);
    expect(screen.getByText('2026.09.18')).toBeInTheDocument();
  });

  it('date가 null이면 날짜를 표시하지 않는다', () => {
    render(
      <RepresentativeEvidenceSection
        items={[{ text: '근거 A', date: null, url: null }]}
      />
    );

    expect(screen.queryByText(/^\d{4}\.\d{2}\.\d{2}$/)).not.toBeInTheDocument();
  });

  it('카드 목록은 가로 스크롤·snap 컨테이너이고 카드는 줄어들지 않는 고정 폭이다', () => {
    render(<RepresentativeEvidenceSection items={items} />);

    expect(screen.getByRole('list')).toHaveClass(
      'overflow-x-auto',
      'snap-x',
      'snap-mandatory'
    );
    screen
      .getAllByRole('listitem')
      .forEach((card) =>
        expect(card).toHaveClass('w-74', 'shrink-0', 'snap-start')
      );
  });
});
