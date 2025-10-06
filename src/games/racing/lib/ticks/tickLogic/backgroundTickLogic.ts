import type { RefObject } from 'react';
import type { TilingSprite } from 'pixi.js';
import type { GameConfigT } from 'shared';

interface IProps {
  tick: number;
  backgroundRef: RefObject<TilingSprite | null>;
  gameConfigRef: RefObject<GameConfigT>;
}

export const backgroundTickLogic = ({ tick, backgroundRef, gameConfigRef }: IProps) => {
  if (!backgroundRef.current) return;
  backgroundRef.current.tilePosition.x -= tick * gameConfigRef.current.speed;
};
