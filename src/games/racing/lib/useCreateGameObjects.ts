import type { Texture } from 'pixi.js';
import {
  COIN_HEIGHT,
  COIN_WIDTH,
  ENEMY_CAR_HEIGHT,
  ENEMY_CAR_WIDTH,
  type GameObjectTypeT,
  type IGameObject,
  SPEED_BOOST_HEIGHT,
  SPEED_BOOST_WIDTH,
} from 'shared';
import { useCallback } from 'react';

const getId = () => Math.random().toString(36).slice(2);

interface IProps {
  enemyCarTextureRef: React.RefObject<Texture | null>;
  coinTextureRef: React.RefObject<Texture | null>;
  speedBoostTextureRef: React.RefObject<Texture | null>;
}

export const useCreateGameObjects = ({ enemyCarTextureRef, coinTextureRef, speedBoostTextureRef }: IProps) => {
  const createGameObject = useCallback(
    (gameObjectType: GameObjectTypeT, x: number): IGameObject | null => {
      const id = getId();

      const general = { id, x, y: 0 };

      if (gameObjectType === 'enemy') {
        return {
          ...general,
          type: 'enemy',
          texture: enemyCarTextureRef.current,
          height: ENEMY_CAR_HEIGHT,
          width: ENEMY_CAR_WIDTH,
        };
      }
      if (gameObjectType === 'coin') {
        return {
          ...general,
          type: 'coin',
          texture: coinTextureRef.current,
          height: COIN_HEIGHT,
          width: COIN_WIDTH,
        };
      }

      if (gameObjectType === 'speedBoost') {
        return {
          ...general,
          type: 'speedBoost',
          texture: speedBoostTextureRef.current,
          height: SPEED_BOOST_HEIGHT,
          width: SPEED_BOOST_WIDTH,
        };
      }

      return null;
    },
    [enemyCarTextureRef, coinTextureRef, speedBoostTextureRef]
  );
  return { createGameObject };
};
