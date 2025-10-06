import { useRef } from 'react';
import type { Sprite, TilingSprite, Text } from 'pixi.js';
import { DEFAULT_GAME_CONFIG, type GameConfigT, type IGameObject } from 'shared';

export const useGameRefs = () => {
  const backgroundSpriteRef = useRef<TilingSprite | null>(null);
  const roadSpriteRef = useRef<TilingSprite | null>(null);
  const userCarSpriteRef = useRef<Sprite | null>(null);
  const gameObjectsRef = useRef<IGameObject[]>([]);
  const distanceTextRef = useRef<Text | null>(null);

  const gameConfigRef = useRef<GameConfigT>(DEFAULT_GAME_CONFIG);

  return {
    backgroundSpriteRef,
    roadSpriteRef,
    userCarSpriteRef,
    gameObjectsRef,
    distanceTextRef,
    gameConfigRef,
  };
};
