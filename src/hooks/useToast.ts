import { useCallback, useEffect, useRef, useState } from 'react';

export function useToast(durationMs = 2800) {
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback(
    (message: string) => {
      window.clearTimeout(timerRef.current);
      setToast(message);
      timerRef.current = window.setTimeout(() => setToast(null), durationMs);
    },
    [durationMs],
  );

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  return { toast, showToast };
}
