import { render, screen } from '@testing-library/react';
import { MentionText } from '@/components/MentionText';

describe('MentionText', () => {
  it('문자열 시작에 오는 멘션은 강조(span, font-bold) 처리된다', () => {
    render(<MentionText text="@홍길동 안녕하세요" />);

    const mention = screen.getByText('@홍길동');
    expect(mention.tagName).toBe('SPAN');
    expect(mention).toHaveClass('font-bold');
  });

  it('공백 뒤에 오는 멘션은 강조 처리된다', () => {
    render(<MentionText text="안녕하세요 @홍길동" />);

    const mention = screen.getByText('@홍길동');
    expect(mention.tagName).toBe('SPAN');
    expect(mention).toHaveClass('font-bold');
  });

  it('이메일 주소처럼 단어 중간에 오는 @는 강조되지 않는다', () => {
    const { container } = render(<MentionText text="test@example.com" />);

    expect(screen.getByText('test@example.com')).toBeInTheDocument();
    expect(container.querySelector('span')).not.toBeInTheDocument();
  });

  it('멘션이 없는 일반 텍스트는 span 없이 그대로 렌더된다', () => {
    const { container } = render(<MentionText text="일반 텍스트입니다" />);

    expect(screen.getByText('일반 텍스트입니다')).toBeInTheDocument();
    expect(container.querySelector('span')).not.toBeInTheDocument();
  });

  it('빈 문자열을 넘기면 에러 없이 빈 콘텐츠를 렌더한다', () => {
    const { container } = render(<MentionText text="" />);

    expect(container).toBeEmptyDOMElement();
  });

  it('한 문자열에 멘션이 여러 개 있으면 모두 강조 처리된다', () => {
    render(<MentionText text="@철수 그리고 @영희 참석" />);

    expect(screen.getByText('@철수')).toHaveClass('font-bold');
    expect(screen.getByText('@영희')).toHaveClass('font-bold');
  });
});
