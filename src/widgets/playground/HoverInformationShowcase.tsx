import { HoverInformation } from '@/widgets/seed-pool/HoverInformation';

const properties = ['미래사업', '혁신사업', '안정사업', '확장사업'] as const;

export function HoverInformationShowcase() {
  return (
    <div className="flex flex-col gap-3 rounded-xl p-6">
      {properties.map((property) => (
        <HoverInformation
          key={property}
          property={property}
          score={82}
          title="신발 전용 소형 건조기"
          hashtags={['UV살균', '소형 송풍 모듈', '히트펌프 저온건조']}
        />
      ))}
      <HoverInformation
        property="혁신사업"
        score={91}
        title="해시태그 줄바꿈 확인용 카드"
        hashtags={[
          'UV살균',
          '소형 송풍 모듈',
          '히트펌프 저온건조',
          '스마트 센서',
          '저소음 설계',
          '에너지 효율 1등급',
        ]}
      />
    </div>
  );
}
