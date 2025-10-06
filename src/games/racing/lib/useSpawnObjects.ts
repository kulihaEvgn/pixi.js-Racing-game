import { useEffect, useRef } from 'react';
import { type GameObjectTypeT, type IGameObject, type ISpawnObjectsConfig } from 'shared';
import { findAvailablePosition } from './utils.ts';

interface IProps {
  isStartGame: boolean;
  gameObjectsListRef: React.RefObject<IGameObject[]>;
  createGameObject: (gameObjectType: GameObjectTypeT, x: number) => IGameObject | null;
  leftBorder: number;
  rightBorder: number;
  triggerRender: () => void;
  spawnObjectsConfig: ISpawnObjectsConfig[];
}

export const useSpawnObjects = ({
  isStartGame,
  gameObjectsListRef,
  createGameObject,
  leftBorder,
  rightBorder,
  triggerRender,
  spawnObjectsConfig,
}: IProps) => {
  // Храним параметры в рефе
  const paramsRef = useRef({
    createGameObject,
    leftBorder,
    rightBorder,
    triggerRender,
  });

  // Обновляем реф при каждом рендере
  paramsRef.current = {
    createGameObject,
    leftBorder,
    rightBorder,
    triggerRender,
  };

  useEffect(() => {
    if (!isStartGame) return;

    // Создаём отдельный интервал для каждого типа объекта
    const intervals = spawnObjectsConfig.map(({ gameObjectType, objectLimit, frequency }) => {
      const spawnObject = () => {
        const params = paramsRef.current;

        const objectsLength = gameObjectsListRef.current.filter((c) => c.type === gameObjectType).length;

        if (objectsLength >= objectLimit) return;

        const newObject = params.createGameObject(gameObjectType, 0);
        if (!newObject) return;

        const availablePosition = findAvailablePosition(
          params.leftBorder,
          params.rightBorder,
          gameObjectsListRef.current,
          newObject.width
        );

        if (availablePosition === null) return;

        gameObjectsListRef.current.push({ ...newObject, x: availablePosition });
        params.triggerRender();
      };

      return setInterval(spawnObject, frequency);
    });

    // Очищаем все интервалы при размонтировании
    return () => {
      intervals.forEach(clearInterval);
    };
  }, [isStartGame, gameObjectsListRef, spawnObjectsConfig]);

  return null;
};
