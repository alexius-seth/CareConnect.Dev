import { useCallback, useEffect, useRef, useState } from 'react';

// Short status message that clears itself after a delay
export function useNotice() {
  const [notice, setNotice] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const showNotice = useCallback((text: string, durationMs = 2500) => {
    clearTimeout(timeoutRef.current);
    setNotice(text);
    timeoutRef.current = setTimeout(() => setNotice(null), durationMs);
  }, []);

  return { notice, showNotice };
}
