import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import { ViewCard } from '@/widgets/seed-pool/ViewCard';

describe('ViewCard', () => {
  it('기본 props로 렌더 시 title, score, date, hashtag가 모두 표시된다', () => {
    render(
      <ViewCard
        property="FUTURE"
        title="AI 냉장고"
        hashtags={['가전', 'AI']}
        score={85}
        date="2025.01.01"
      />
    );

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('85점')).toBeInTheDocument();
    expect(screen.getByText('2025.01.01')).toBeInTheDocument();
    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();
  });

  it('hashtags가 빈 배열이면 해시태그가 렌더되지 않는다', () => {
    render(
      <ViewCard
        property="FUTURE"
        title="AI 냉장고"
        hashtags={[]}
        score={85}
        date="2025.01.01"
      />
    );

    expect(screen.queryByText('#')).not.toBeInTheDocument();
  });

  it('score가 0이면 0점이 표시된다', () => {
    render(
      <ViewCard
        property="FUTURE"
        title="AI 냉장고"
        hashtags={['가전']}
        score={0}
        date="2025.01.01"
      />
    );

    expect(screen.getByText('0점')).toBeInTheDocument();
  });

  it.each(['FUTURE', 'INNOVATION', 'STABLE', 'EXPANSION'] as const)(
    'property가 %s이면 SingleBadge에 해당 텍스트가 렌더된다',
    (property) => {
      render(
        <ViewCard
          property={property}
          title="AI 냉장고"
          hashtags={['가전']}
          score={85}
          date="2025.01.01"
        />
      );

      expect(
        screen.getByText(SEED_POOL_PROPERTY_LABEL[property])
      ).toBeInTheDocument();
    }
  );

  it('onIconClick 미전달 시 북마크 버튼을 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(
      <ViewCard
        property="FUTURE"
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        date="2025.01.01"
      />
    );

    await expect(user.click(screen.getByRole('button'))).resolves.not.toThrow();
  });

  it('onIconClick 전달 시 북마크 버튼을 클릭하면 핸들러가 호출된다', async () => {
    const user = userEvent.setup();
    const handleIconClick = vi.fn();
    render(
      <ViewCard
        property="FUTURE"
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        date="2025.01.01"
        onIconClick={handleIconClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(handleIconClick).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(
      <ViewCard
        property="FUTURE"
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        date="2025.01.01"
        className="custom-class"
      />
    );

    expect(
      screen.getByText('AI 냉장고').closest('div.custom-class')
    ).toBeInTheDocument();
  });
});
