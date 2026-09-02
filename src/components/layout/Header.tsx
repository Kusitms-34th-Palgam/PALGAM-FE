import { useMatches } from '@tanstack/react-router';

export function Header() {
  const matches = useMatches();
  const title = [...matches].reverse().find((match) => match.staticData?.title)
    ?.staticData.title;

  return (
    <header className="border-b border-gray-200 px-6 py-4">
      <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
    </header>
  );
}
