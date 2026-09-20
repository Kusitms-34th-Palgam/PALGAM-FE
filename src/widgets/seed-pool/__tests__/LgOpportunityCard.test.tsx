import { render, screen } from '@testing-library/react';
import { LgOpportunityCard } from '@/widgets/seed-pool/LgOpportunityCard';

describe('LgOpportunityCard', () => {
  it('헤더 점수와 3개 항목(기술·고객 · 채널·포트폴리오 접점)의 점수가 표시된다', () => {
    render(
      <LgOpportunityCard
        lgOpportunity={{
          score: 58.88,
          technologyFit: 50,
          customerChannelFit: 62.5,
          portfolioFit: 75,
        }}
      />
    );

    expect(screen.getByText('58.88점')).toBeInTheDocument();
    expect(screen.getByText('기술 접점').nextElementSibling).toHaveTextContent(
      '50점'
    );
    expect(
      screen.getByText('고객 · 채널 접점').nextElementSibling
    ).toHaveTextContent('62.5점');
    expect(
      screen.getByText('포트폴리오 접점').nextElementSibling
    ).toHaveTextContent('75점');
  });

  it('헤더 점수·항목 점수가 null이면 "-"로 표시된다', () => {
    render(
      <LgOpportunityCard
        lgOpportunity={{
          score: null,
          technologyFit: null,
          customerChannelFit: null,
          portfolioFit: null,
        }}
      />
    );

    // 헤더 1 + 항목 3
    expect(screen.getAllByText('-')).toHaveLength(4);
  });
});
