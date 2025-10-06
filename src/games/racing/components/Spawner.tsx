import { type GameConfigT, type GameObjectTypeT, type IGameObject, type ISpawnObjectsConfig } from 'shared';
import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';
import type { ContainerChild, Sprite } from 'pixi.js';
import { useSpawnObjects } from '../lib/useSpawnObjects.ts';
import { useSpawnerTick } from '@/games/racing/lib/ticks/useSpawnerTick.ts';
import { useRenderTrigger } from '@/games/racing/lib/useRenderTrigger.ts';

interface IProps {
  playerSpriteRef: RefObject<Sprite | null>;
  gameObjectsRef: RefObject<IGameObject[]>;
  leftBorder: number;
  rightBorder: number;
  height: number;
  isStartGame: boolean;
  gameOver: boolean;
  gameConfigRef: RefObject<GameConfigT>;
  onCollision: (enemy: IGameObject) => void;

  createGameObject: (gameObjectType: GameObjectTypeT, x: number) => IGameObject | null;
  spawnObjectsConfig: ISpawnObjectsConfig[];
}

export const Spawner = ({
  playerSpriteRef,
  gameObjectsRef,
  leftBorder,
  rightBorder,
  height,
  isStartGame,
  gameOver,
  onCollision,
  gameConfigRef,
  createGameObject,
  spawnObjectsConfig,
}: IProps) => {
  const { triggerRender } = useRenderTrigger();

  const containersRef = useRef<Map<string, ContainerChild>>(new Map());
  const collisionCooldownRef = useRef(false);

  const handleCollision = useCallback(
    (enemy: IGameObject) => {
      if (!collisionCooldownRef.current) {
        collisionCooldownRef.current = true;
        onCollision(enemy);

        setTimeout(() => {
          collisionCooldownRef.current = false;
        }, 100);
      }
    },
    [onCollision]
  );

  useEffect(() => {
    if (gameOver) {
      gameObjectsRef.current = [];
      containersRef.current.clear();
      triggerRender();
    }
  }, [gameOver, triggerRender, gameObjectsRef]);

  useSpawnObjects({
    isStartGame,
    gameObjectsListRef: gameObjectsRef,
    leftBorder,
    rightBorder,
    triggerRender,
    createGameObject,
    spawnObjectsConfig,
  });

  useSpawnerTick({
    isStartGame,
    gameObjectsRef,
    containersRef,
    playerSpriteRef,
    gameConfigRef,
    height,
    handleCollision,
    triggerRender,
  });

  return (
    <>
      {gameObjectsRef.current.map((object) => (
        <pixiContainer
          key={object.id}
          ref={(el) => {
            if (el) containersRef.current.set(object.id, el);
            else containersRef.current.delete(object.id);
          }}
          x={object.x}
          y={object.y}
          zIndex={3}
        >
          {object.texture && (
            <pixiSprite
              texture={object.texture}
              width={object.width}
              height={object.height}
              anchor={0.5}
              rotation={Math.PI}
            />
          )}
        </pixiContainer>
      ))}
    </>
  );
};
