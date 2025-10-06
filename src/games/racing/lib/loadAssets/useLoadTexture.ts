import { Assets, type Texture } from 'pixi.js';
import { useEffect, useRef, useState } from 'react';

const loadTexture = async (src: string) => await Assets.load(src);

export const useLoadTexture = (src: string) => {
  const textureRef = useRef<Texture | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    (async () => {
      const texture = (await loadTexture(src)) as Texture;
      textureRef.current = texture;
      setIsLoading(false);
    })();
  }, [src]);

  return { isLoading, textureRef };
};
