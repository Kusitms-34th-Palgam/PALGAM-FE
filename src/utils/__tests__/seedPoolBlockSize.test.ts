import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';

describe('scoreToBlockSize', () => {
  it('score가 null이면 xs를 반환한다', () => {
    expect(scoreToBlockSize(null)).toBe('xs');
  });

  it('83 이상이면 xl을 반환한다', () => {
    expect(scoreToBlockSize(83)).toBe('xl');
  });

  it('83보다 큰 값도 xl을 반환한다', () => {
    expect(scoreToBlockSize(100)).toBe('xl');
  });

  it('73 이상 83 미만이면 l을 반환한다', () => {
    expect(scoreToBlockSize(73)).toBe('l');
  });

  it('82.99는 l 구간 상한 경계값으로 l을 반환한다', () => {
    expect(scoreToBlockSize(82.99)).toBe('l');
  });

  it('51 이상 73 미만이면 m을 반환한다', () => {
    expect(scoreToBlockSize(51)).toBe('m');
  });

  it('72.99는 m 구간 상한 경계값으로 m을 반환한다', () => {
    expect(scoreToBlockSize(72.99)).toBe('m');
  });

  it('37 이상 51 미만이면 s를 반환한다', () => {
    expect(scoreToBlockSize(37)).toBe('s');
  });

  it('50.99는 s 구간 상한 경계값으로 s를 반환한다', () => {
    expect(scoreToBlockSize(50.99)).toBe('s');
  });

  it('37 미만이면 xs를 반환한다', () => {
    expect(scoreToBlockSize(36.99)).toBe('xs');
  });

  it('0이면 xs를 반환한다', () => {
    expect(scoreToBlockSize(0)).toBe('xs');
  });
});
