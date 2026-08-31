import { useState } from 'react';
import { cn } from '@/utils/cn';

function App() {
  const [active, setActive] = useState(false);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50">
      <h1 className="text-2xl font-bold text-gray-900">Palgam</h1>
      <button
        type="button"
        onClick={() => setActive((v) => !v)}
        className={cn(
          'w-24 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
          active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
        )}
      >
        {active ? 'Active' : 'Inactive'}
      </button>
    </div>
  );
}

export default App;
