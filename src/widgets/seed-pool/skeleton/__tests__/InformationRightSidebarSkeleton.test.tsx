import { render } from '@testing-library/react';
import { InformationRightSidebarSkeleton } from '@/widgets/seed-pool/skeleton/InformationRightSidebarSkeleton';

describe('InformationRightSidebarSkeleton', () => {
  it('variant 미지정 시 트렌드맵 레이아웃 클래스가 적용된다', () => {
    const { container } = render(<InformationRightSidebarSkeleton />);
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('w-[501px]', 'rounded-lg');
  });

  it("variant='list'일 때 리스트 레이아웃 클래스가 적용되고 트렌드맵 전용 클래스는 없다", () => {
    const { container } = render(
      <InformationRightSidebarSkeleton variant="list" />
    );
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('h-full', 'w-full', 'justify-between');
    expect(root).not.toHaveClass('w-[501px]');
  });

  it('className으로 전달한 클래스가 기본 클래스와 함께 적용된다', () => {
    const { container } = render(
      <InformationRightSidebarSkeleton className="custom-test-class" />
    );
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('custom-test-class', 'flex', 'flex-col');
  });

  it('최상위 컨테이너에 aria-hidden이 적용되어 스크린리더에서 숨겨진다', () => {
    const { container } = render(<InformationRightSidebarSkeleton />);
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveAttribute('aria-hidden', 'true');
  });
});
