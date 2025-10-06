import { COLLISION_TIMEOUT, type GameConfigT, GameStatusE, type IGameObject, SPEED_BOOST_DURATION } from 'shared';
import { type RefObject, useCallback } from 'react';

interface IProps {
  gameConfigRef: RefObject<GameConfigT>;
  triggerRender: () => void;
}

export const useCollision = ({ gameConfigRef, triggerRender }: IProps) => {
  const handleCollision = useCallback(
    (object: IGameObject) => {
      let collisionTimeout: number | undefined;
      let busterTimeout: number | undefined;

      if (object.type === 'enemy') {
        if (collisionTimeout) clearTimeout(collisionTimeout);
        gameConfigRef.current.playerLife = gameConfigRef.current.playerLife - 1;

        if (gameConfigRef.current.playerLife === 0) {
          gameConfigRef.current.status = GameStatusE.ended;
        }
        gameConfigRef.current.isCollision = true;

        collisionTimeout = setTimeout(() => {
          gameConfigRef.current.isCollision = false;
        }, COLLISION_TIMEOUT);
      }
      if (object.type === 'coin') {
        gameConfigRef.current.coinCount = gameConfigRef.current.coinCount + 1;
      }
      if (object.type === 'speedBoost') {
        if (busterTimeout) clearTimeout(busterTimeout);
        gameConfigRef.current.isSpeedBoostActive = true;

        busterTimeout = setTimeout(() => {
          gameConfigRef.current.isSpeedBoostActive = false;
        }, SPEED_BOOST_DURATION);
      }
      triggerRender();
    },
    [gameConfigRef, triggerRender]
  );

  return { handleCollision };
};
