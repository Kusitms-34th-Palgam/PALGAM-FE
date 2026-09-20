import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ComponentListShowcase } from '@/widgets/playground/ComponentListShowcase';

const TITLE = '1인 가구 소형 식기세척기 반복 검색 및 구매 전환';
const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];

describe('ComponentListShowcase', () => {
  it('두 행 모두 배지 속성, 제목, 점수, 해시태그, 날짜가 올바르게 렌더링된다', () => {
    render(<ComponentListShowcase />);

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
    expect(screen.getAllByText(TITLE)).toHaveLength(2);
    expect(screen.getAllByText('82점')).toHaveLength(2);
    expect(screen.getAllByText('2026-08-27')).toHaveLength(2);
    HASHTAGS.forEach((tag) => {
      expect(screen.getAllByText(tag)).toHaveLength(2);
    });
  });

  it('첫 번째 행에는 체크박스가 없고 두 번째 행에만 체크박스가 있다', () => {
    render(<ComponentListShowcase />);

    expect(screen.getAllByRole('checkbox')).toHaveLength(1);
  });

  it('두 번째 행 체크박스를 클릭하면 체크 상태가 토글되고, 다시 클릭하면 원래대로 돌아온다', async () => {
    const user = userEvent.setup();
    render(<ComponentListShowcase />);
    const checkbox = screen.getByRole('checkbox');

    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });
});
