import { cn } from '@/utils/cn';

describe('cn', () => {
  it('커스텀 폰트사이즈 토큰과 텍스트 색상 토큰을 함께 쓰면 둘 다 유지된다', () => {
    expect(cn('text-title-5', 'text-foreground-normal-reverse')).toBe(
      'text-title-5 text-foreground-normal-reverse'
    );
  });

  it('같은 폰트사이즈 토큰끼리 충돌하면 마지막 클래스만 남는다', () => {
    expect(cn('text-body-1', 'text-body-2')).toBe('text-body-2');
  });

  it('같은 텍스트 색상 토큰끼리 충돌하면 마지막 클래스만 남는다', () => {
    expect(cn('text-foreground-normal', 'text-foreground-normal-reverse')).toBe(
      'text-foreground-normal-reverse'
    );
  });

  it('falsy 값은 무시하고 조건부 클래스를 병합한다', () => {
    const isHidden = false;
    expect(cn('base', isHidden && 'hidden', undefined, 'extra')).toBe(
      'base extra'
    );
  });
});
