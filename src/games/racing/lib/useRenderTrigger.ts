import { useCallback, useRef, useState } from 'react';

export const useRenderTrigger = () => {
  const forceUpdateRef = useRef(0);
  const [, setForceUpdate] = useState(0);

  const triggerRender = useCallback(() => {
    forceUpdateRef.current++;
    setForceUpdate(forceUpdateRef.current);
  }, []);

  return { triggerRender };
};
