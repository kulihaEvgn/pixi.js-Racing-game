import type { Sprite } from 'pixi.js';
import type { RefObject } from 'react';
import {
  type DirectionT,
  PLAYER_CAR_ANGLE_SPEED,
  PLAYER_CAR_MAX_ANGLE,
  PLAYER_CAR_MOVE_SPEED,
  PLAYER_CAR_WIDTH,
} from 'shared';

interface IProps {
  tick: number;
  userRef: RefObject<Sprite | null>;
  heldDirection: DirectionT[];
  leftBorder: number;
  rightBorder: number;
}

export const userTickLogic = ({ tick, userRef, heldDirection, leftBorder, rightBorder }: IProps) => {
  if (!userRef.current) return;

  const offsetX = userRef.current.x;

  const angle = userRef.current.rotation;

  const touchRightBorder = offsetX >= rightBorder - PLAYER_CAR_WIDTH / 2;
  const touchLeftBorder = offsetX <= leftBorder + PLAYER_CAR_WIDTH / 2;

  const isGoRight = heldDirection.includes('RIGHT');
  const isGoLeft = heldDirection.includes('LEFT');

  // Движение влево
  if (isGoLeft && !touchLeftBorder) {
    userRef.current.x = offsetX - tick * PLAYER_CAR_MOVE_SPEED;
    userRef.current.rotation = Math.max(-PLAYER_CAR_MAX_ANGLE, angle - tick * PLAYER_CAR_ANGLE_SPEED);
  }
  // Движение вправо
  else if (isGoRight && !touchRightBorder) {
    userRef.current.x = offsetX + tick * PLAYER_CAR_MOVE_SPEED;
    userRef.current.rotation = Math.min(PLAYER_CAR_MAX_ANGLE, angle + tick * PLAYER_CAR_ANGLE_SPEED);
  }
  // Возврат угла к 0, когда не нажаты клавиши
  else if (!isGoLeft && !isGoRight) {
    if (angle < 0) {
      // Возврат от отрицательного угла (был поворот влево)
      userRef.current.rotation = Math.min(0, angle + tick * (PLAYER_CAR_ANGLE_SPEED * 2));
    } else if (angle > 0) {
      // Возврат от положительного угла (был поворот вправо)
      userRef.current.rotation = Math.max(0, angle - tick * (PLAYER_CAR_ANGLE_SPEED * 2));
    }
  }
};
