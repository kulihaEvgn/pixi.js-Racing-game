import type { RefObject } from 'react';
import { useTick } from '@pixi/react';
import type { ContainerChild, Sprite } from 'pixi.js';
import {
  ENEMY_CAR_MAX_SPEED,
  ENEMY_CAR_MIN_SPEED,
  type GameConfigT,
  getRandomRangeNumber,
  type IGameObject,
} from 'shared';
import { checkCollisionWithBuffer } from '@/games/racing/lib/checkCollision';

interface IProps {
  isStartGame: boolean;

  gameObjectsRef: RefObject<IGameObject[]>;
  containersRef: RefObject<Map<string, ContainerChild>>;
  playerSpriteRef: RefObject<Sprite | null>;

  gameConfigRef: RefObject<GameConfigT>;
  height: number;

  handleCollision: (enemy: IGameObject) => void;
  triggerRender: () => void;
}

export const useSpawnerTick = ({
  isStartGame,
  gameObjectsRef,
  containersRef,
  playerSpriteRef,
  gameConfigRef,
  height,
  handleCollision,
  triggerRender,
}: IProps) => {
  useTick((ticker) => {
    if (!isStartGame) return;

    let needsUpdate = false;
    const isSpeedBoostActive = gameConfigRef.current.isSpeedBoostActive;

    gameObjectsRef.current = gameObjectsRef.current.filter((object) => {
      const container = containersRef.current.get(object.id);

      const gameSpeed = gameConfigRef.current.speed;
      const enemySpeed = isSpeedBoostActive
        ? gameSpeed / 2
        : getRandomRangeNumber(ENEMY_CAR_MIN_SPEED, ENEMY_CAR_MAX_SPEED);

      if (container) {
        // Обновляем позицию напрямую через ref
        container.y += ticker.deltaTime * (object.type === 'enemy' ? enemySpeed : gameSpeed);
        object.y = container.y;

        // Проверка коллизии
        const userCarX = playerSpriteRef.current?.x || 0;
        const userCarY = playerSpriteRef.current?.y || 0;
        if (checkCollisionWithBuffer({ x: userCarX, y: userCarY }, object, 10)) {
          handleCollision(object);
          containersRef.current.delete(object.id);
          needsUpdate = true;
          return false;
        }

        // Удаление за границами экрана
        if (container.y < -object.height || container.y > height + object.height) {
          containersRef.current.delete(object.id);
          needsUpdate = true;
          return false;
        }
      }

      return true;
    });

    if (needsUpdate) triggerRender();
  });

  return null;
};
