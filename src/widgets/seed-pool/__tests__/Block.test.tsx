import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Block } from '@/widgets/seed-pool/Block';

describe('Block', () => {
  it('size가 m이면 score·점·item·product 텍스트를 렌더한다', () => {
    render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        score={96}
        product="건조기"
        item="살균건조기"
      />
    );

    expect(screen.getByText('96')).toBeInTheDocument();
    expect(screen.getByText('점')).toBeInTheDocument();
    expect(screen.getByText('건조기')).toBeInTheDocument();
    expect(screen.getByText('살균건조기')).toBeInTheDocument();
  });

  it('소수 점수는 반올림하지 않고 소수점을 버려 표시한다', () => {
    // 크기 구간(scoreToBlockSize)이 원점수 기준이라 72.92가 "73"으로 보이면 l 기준(73)과 어긋나 보인다
    render(<Block businessDivision="KITCHEN_SOLUTION" score={72.92} />);

    expect(screen.getByText('72')).toBeInTheDocument();
  });

  it.each(['xs', 's'] as const)(
    'size가 %s이면 내용을 렌더하지 않고 item을 접근 가능한 이름으로 노출한다',
    (size) => {
      render(
        <Block
          businessDivision="KITCHEN_SOLUTION"
          size={size}
          score={96}
          item="살균건조기"
        />
      );

      expect(screen.queryByText('96')).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: '살균건조기' })
      ).toBeInTheDocument();
    }
  );

  it.each(['xs', 's'] as const)(
    'size가 %s이고 hashtags가 있으면 hover용 해시태그 텍스트를 렌더한다',
    (size) => {
      render(
        <Block
          businessDivision="KITCHEN_SOLUTION"
          size={size}
          score={96}
          item="살균건조기"
          hashtags={['AI', '가전']}
        />
      );

      expect(screen.getByText('#AI')).toBeInTheDocument();
      expect(screen.getByText('#가전')).toBeInTheDocument();
    }
  );

  it('size가 m이면 hashtags를 전달해도 hover용 해시태그를 렌더하지 않는다', () => {
    render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        score={96}
        item="살균건조기"
        hashtags={['AI']}
      />
    );

    expect(screen.queryByText('#AI')).not.toBeInTheDocument();
  });

  it.each([
    ['KITCHEN_SOLUTION', 'bg-background-green'],
    ['LIVING_SOLUTION', 'bg-background-pink'],
    ['BUILTIN_COOKING', 'bg-background-yellow'],
    ['COMPONENT_SOLUTION', 'bg-background-blue'],
  ] as const)(
    'size가 xs이면 property가 %s일 때 배경 이미지 없이 %s 단색 클래스가 적용된다',
    (businessDivision, expectedClass) => {
      const { container } = render(
        <Block
          businessDivision={businessDivision}
          size="xs"
          item="살균건조기"
        />
      );

      expect(screen.getByRole('button')).toHaveClass(expectedClass);
      expect(container.querySelector('img')).not.toBeInTheDocument();
    }
  );

  // 각 그라데이션 SVG의 첫 stop 색 (Figma 원본). property별로 다른 배경이 깔리는지 확인.
  it.each([
    ['KITCHEN_SOLUTION', '41E295'],
    ['LIVING_SOLUTION', 'FF919E'],
    ['BUILTIN_COOKING', 'FFA747'],
    ['COMPONENT_SOLUTION', 'A5E8F8'],
  ] as const)(
    'size가 m이면 property가 %s일 때 해당 색(%s) 배경 이미지가 깔린다',
    (businessDivision, stopColor) => {
      const { container } = render(
        <Block businessDivision={businessDivision} item="살균건조기" />
      );

      const bg = container.querySelector('img');
      expect(bg).toHaveAttribute('alt', '');
      expect(bg?.getAttribute('src')?.toUpperCase()).toContain(stopColor);
    }
  );

  it('selected이면 aria-current가 붙고 뱃지 배경만 회색으로 바뀐다 (텍스트 색은 유지)', () => {
    render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        score={96}
        product="건조기"
        selected
      />
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-current', 'true');
    expect(button).not.toHaveAttribute('aria-pressed');
    expect(screen.getByText('건조기')).toHaveClass(
      'bg-foreground-tetiary-lighter',
      'text-foreground-green'
    );
  });

  it('checked prop이 없으면 aria-pressed를 렌더하지 않는다', () => {
    render(
      <Block businessDivision="KITCHEN_SOLUTION" score={96} item="살균건조기" />
    );

    expect(screen.getByRole('button')).not.toHaveAttribute('aria-pressed');
  });

  it('기본 상태에서 hover 시 뱃지 배경이 quanternary로 바뀌는 클래스를 갖는다', () => {
    render(
      <Block businessDivision="KITCHEN_SOLUTION" score={96} product="건조기" />
    );

    expect(screen.getByText('건조기')).toHaveClass(
      'bg-background-normal',
      'group-hover:bg-foreground-quanternary'
    );
  });

  it('checked이면 aria-pressed=true, 6px 바깥 아웃라인, 체크 아이콘을 렌더한다', () => {
    const { container } = render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        score={96}
        item="살균건조기"
        checked
      />
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button.className).toContain('outline:6px_solid');
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it.each(['xs', 's'] as const)(
    'size가 %s이고 checked이면 체크 아이콘을 렌더한다',
    (size) => {
      const { container } = render(
        <Block
          businessDivision="KITCHEN_SOLUTION"
          size={size}
          item="살균건조기"
          checked
        />
      );

      expect(container.querySelector('svg')).toBeInTheDocument();
    }
  );

  it('size가 xl이면 로고 워터마크 SVG가 추가로 렌더된다', () => {
    const { container: containerL } = render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        score={96}
        item="살균건조기"
        size="l"
      />
    );
    const { container: containerXl } = render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        score={96}
        item="살균건조기"
        size="xl"
      />
    );

    expect(containerL.querySelectorAll('svg')).toHaveLength(0);
    expect(containerXl.querySelectorAll('svg')).toHaveLength(1);
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const onClick = vi.fn();
    render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        item="살균건조기"
        onClick={onClick}
      />
    );

    await userEvent.click(screen.getByRole('button'));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('마우스를 올리면 onMouseEnter가 호출된다', async () => {
    const onMouseEnter = vi.fn();
    render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        item="살균건조기"
        onMouseEnter={onMouseEnter}
      />
    );

    await userEvent.hover(screen.getByRole('button'));

    expect(onMouseEnter).toHaveBeenCalledOnce();
  });

  it('className prop 전달 시 해당 클래스가 포함된다', () => {
    render(
      <Block
        businessDivision="KITCHEN_SOLUTION"
        item="살균건조기"
        className="custom-class"
      />
    );

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });
});
