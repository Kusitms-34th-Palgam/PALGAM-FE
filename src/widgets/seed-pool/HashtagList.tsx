type HashtagListProps = {
  hashtags: string[];
};

export function HashtagList({ hashtags }: HashtagListProps) {
  return (
    <div className="leading-xl flex flex-wrap items-center gap-1 text-[13px]">
      {hashtags.map((hashtag, index) => (
        <span key={`${index}-${hashtag}`} className="inline-flex items-center">
          <span className="text-foreground-tetiary">#</span>
          <span className="text-foreground-secondary-lighter">{hashtag}</span>
        </span>
      ))}
    </div>
  );
}
