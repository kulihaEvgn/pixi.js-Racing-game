import { useEffect, useState } from 'react';
import { type IBorders, type ISize, GAME_FIELD_WIDTH } from 'shared';

const getWindowSize = (): ISize => {
  return { width: window.innerWidth, height: window.innerHeight };
};

const getBorders = (width: number): IBorders => {
  const isSmallWidth = width <= GAME_FIELD_WIDTH;

  const roadX = isSmallWidth ? 0 : (width - GAME_FIELD_WIDTH) / 2;
  return {
    leftBorder: roadX,
    rightBorder: isSmallWidth ? width : roadX + GAME_FIELD_WIDTH,
  };
};

export const useSizes = () => {
  const [sizes, setSizes] = useState<ISize>(getWindowSize);
  const [gameFieldBorders, setGameFieldBorders] = useState(getBorders(sizes.width));

  useEffect(() => {
    setGameFieldBorders(getBorders(sizes.width));
  }, [sizes.width]);

  useEffect(() => {
    const updateSize = () => {
      setSizes(getWindowSize());
    };
    window.addEventListener('resize', updateSize);
    return () => {
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  return { ...sizes, ...gameFieldBorders };
};
