import { useTick } from '@pixi/react';
import type { Sprite, TilingSprite, Text } from 'pixi.js';
import { DEFAULT_GAME_SPEED, type DirectionT, type GameConfigT, MAX_GAME_SPEED, MIN_GAME_SPEED } from 'shared';
import { type RefObject, useCallback } from 'react';
import { backgroundTickLogic } from '@/games/racing/lib/ticks/tickLogic/backgroundTickLogic';
import { userTickLogic } from '@/games/racing/lib/ticks/tickLogic/userTickLogic';
import { roadTickLogic } from '@/games/racing/lib/ticks/tickLogic/roadTickLogic';

export interface IGlobalTickProps {
  backgroundSpriteRef: RefObject<TilingSprite | null>;
  roadSpriteRef: RefObject<TilingSprite | null>;
  userCarSpriteRef: RefObject<Sprite | null>;
  distanceTextRef: RefObject<Text | null>;

  isStartGame: boolean;
  isGameOver: boolean;

  gameConfigRef: RefObject<GameConfigT>;

  leftBorder: number;
  rightBorder: number;

  heldDirection: DirectionT[];
}

export const useGlobalTick = ({
  backgroundSpriteRef,
  roadSpriteRef,
  userCarSpriteRef,
  distanceTextRef,

  isStartGame,
  isGameOver,

  gameConfigRef,

  leftBorder,
  rightBorder,

  heldDirection,
}: IGlobalTickProps) => {
  const distanceLogic = useCallback(
    (tick: number, gameConfigRef: RefObject<GameConfigT>) => {
      const distance = (gameConfigRef.current.distance +=
        (Math.round(tick) * gameConfigRef.current.speed) / 20).toFixed(0);

      gameConfigRef.current.distance = +distance;

      if (!distanceTextRef.current) return;
      distanceTextRef.current.text = `${distance}m`;
    },
    [distanceTextRef]
  );

  const collisionLogic = useCallback((tick: number, gameConfigRef: RefObject<GameConfigT>) => {
    const isCollision = gameConfigRef.current.isCollision;

    if (isCollision && gameConfigRef.current.speed > MIN_GAME_SPEED) {
      gameConfigRef.current.isSpeedBoostActive = false;
      gameConfigRef.current.speed -= tick / 2;
    } else if (!isCollision && gameConfigRef.current.speed < DEFAULT_GAME_SPEED) {
      gameConfigRef.current.speed += tick * 2;
    }
  }, []);

  const boostLogic = useCallback((tick: number, gameConfigRef: RefObject<GameConfigT>) => {
    const isSpeedBoostActive = gameConfigRef.current.isSpeedBoostActive;
    const gameSpeed = gameConfigRef.current.speed;

    if (isSpeedBoostActive) {
      if (gameSpeed < MAX_GAME_SPEED) {
        gameConfigRef.current.speed += tick;
      }
    }
    if (!isSpeedBoostActive) {
      if (gameSpeed > DEFAULT_GAME_SPEED) {
        gameConfigRef.current.speed -= tick / 4;
      }
    }
  }, []);

  useTick((ticker) => {
    if (!isStartGame || isGameOver) return;
    const tick = ticker.deltaTime;

    collisionLogic(tick, gameConfigRef);
    distanceLogic(tick, gameConfigRef);
    boostLogic(tick, gameConfigRef);

    backgroundTickLogic({ tick, backgroundRef: backgroundSpriteRef, gameConfigRef });
    roadTickLogic({ tick, roadRef: roadSpriteRef, gameConfigRef });
    userTickLogic({
      tick,
      userRef: userCarSpriteRef,
      heldDirection,
      leftBorder,
      rightBorder,
    });
  });

  return null;
};
