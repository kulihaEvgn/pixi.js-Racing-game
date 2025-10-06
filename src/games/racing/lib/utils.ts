import { getRandomRangeNumber, type IGameObject } from 'shared';

const isPositionAvailable = (x: number, existingEnemies: IGameObject[], objectWidth: number): boolean => {
  const minDistance: number = objectWidth * 1.5;
  return !existingEnemies.some((enemy) => Math.abs(enemy.x - x) < minDistance);
};

export const findAvailablePosition = (
  leftBorder: number,
  rightBorder: number,
  existingEnemies: IGameObject[],
  objectWidth: number,
  maxAttempts: number = 10
): number | null => {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const x = getRandomRangeNumber(leftBorder + objectWidth / 2, rightBorder - objectWidth / 2);

    if (isPositionAvailable(x, existingEnemies, objectWidth)) return x;
  }
  return null;
};
