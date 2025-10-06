import type { Sprite, Texture } from 'pixi.js';
import { PLAYER_CAR_HEIGHT, PLAYER_CAR_WIDTH } from 'shared';

interface IProps {
  width: number;
  height: number;
  textureRef: React.RefObject<Texture | null>;
  userCarSpriteRef: React.RefObject<Sprite | null>;
}

export const UserCar = ({ height, textureRef, width, userCarSpriteRef }: IProps) => {
  return (
    textureRef.current && (
      <pixiSprite
        ref={(el) => {
          userCarSpriteRef.current = el;
        }}
        texture={textureRef.current}
        x={width / 2}
        y={height - PLAYER_CAR_HEIGHT}
        width={PLAYER_CAR_WIDTH}
        height={PLAYER_CAR_HEIGHT}
        zIndex={3}
        anchor={0.5}
        interactive
      />
    )
  );
};
