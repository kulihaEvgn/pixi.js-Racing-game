import type { RefObject } from 'react';
import type { TilingSprite } from 'pixi.js';
import { type GameConfigT } from 'shared';

interface IProps {
  tick: number;
  roadRef: RefObject<TilingSprite | null>;
  gameConfigRef: RefObject<GameConfigT>;
}

export const roadTickLogic = ({ tick, roadRef, gameConfigRef }: IProps) => {
  if (!roadRef.current) return;
  const speed = gameConfigRef.current.speed;
  roadRef.current.tilePosition.y += tick * speed;
};
