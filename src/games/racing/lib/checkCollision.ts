import { PLAYER_CAR_HEIGHT, PLAYER_CAR_WIDTH, type IGameObject, type IXYPosition } from 'shared';

export const checkCollisionWithBuffer = (player: IXYPosition, object: IGameObject, buffer: number = 5): boolean => {
  const playerWidth = PLAYER_CAR_WIDTH - buffer;
  const playerHeight = PLAYER_CAR_HEIGHT - buffer;
  const enemyWidth = object.width - buffer;
  const enemyHeight = object.height - buffer;

  return (
    player.x - playerWidth / 2 < object.x + enemyWidth / 2 &&
    player.x + playerWidth / 2 > object.x - enemyWidth / 2 &&
    player.y - playerHeight / 2 < object.y + enemyHeight / 2 &&
    player.y + playerHeight / 2 > object.y - enemyHeight / 2
  );
};

export const checkCircularCollision = (
  player: { x: number; y: number },
  object: IGameObject,
  radius: number = PLAYER_CAR_WIDTH / 2
): boolean => {
  const dx = player.x - object.x;
  const dy = player.y - object.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  return distance < radius * 2;
};
