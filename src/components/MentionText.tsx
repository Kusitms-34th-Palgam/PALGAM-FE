type MentionTextProps = {
  text: string;
};

export function MentionText({ text }: MentionTextProps) {
  return (
    <>
      {text.split(/(?<=^|\s)(@\S+)/g).map((part, index) =>
        part.startsWith('@') ? (
          <span key={index} className="text-foreground-primary font-bold">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
