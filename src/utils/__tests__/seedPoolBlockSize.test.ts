import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';

describe('scoreToBlockSize', () => {
  it('score가 null이면 xs를 반환한다', () => {
    expect(scoreToBlockSize(null)).toBe('xs');
  });

  it('70 이상이면 xl을 반환한다', () => {
    expect(scoreToBlockSize(70)).toBe('xl');
  });

  it('70보다 큰 값도 xl을 반환한다', () => {
    expect(scoreToBlockSize(100)).toBe('xl');
  });

  it('50 이상 70 미만이면 l을 반환한다', () => {
    expect(scoreToBlockSize(50)).toBe('l');
  });

  it('69는 l 구간 상한 경계값으로 l을 반환한다', () => {
    expect(scoreToBlockSize(69)).toBe('l');
  });

  it('35 이상 50 미만이면 m을 반환한다', () => {
    expect(scoreToBlockSize(35)).toBe('m');
  });

  it('49는 m 구간 상한 경계값으로 m을 반환한다', () => {
    expect(scoreToBlockSize(49)).toBe('m');
  });

  it('23 이상 35 미만이면 s를 반환한다', () => {
    expect(scoreToBlockSize(23)).toBe('s');
  });

  it('34는 s 구간 상한 경계값으로 s를 반환한다', () => {
    expect(scoreToBlockSize(34)).toBe('s');
  });

  it('23 미만이면 xs를 반환한다', () => {
    expect(scoreToBlockSize(22)).toBe('xs');
  });

  it('0이면 xs를 반환한다', () => {
    expect(scoreToBlockSize(0)).toBe('xs');
  });
});
