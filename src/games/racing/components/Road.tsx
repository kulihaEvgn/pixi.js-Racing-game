import type { Texture, TilingSprite } from 'pixi.js';
import { useMemo } from 'react';
import { GAME_FIELD_WIDTH } from 'shared';

interface IProps {
  width: number;
  height: number;
  textureRef: React.RefObject<Texture | null>;
  roadSpriteRef: React.RefObject<TilingSprite | null>;
}

export const Road = ({ width, height, textureRef, roadSpriteRef }: IProps) => {
  const scaleX = useMemo(() => (width > GAME_FIELD_WIDTH ? 1 : width / GAME_FIELD_WIDTH), [width]);

  return (
    textureRef.current && (
      <pixiTilingSprite
        ref={(el) => {
          roadSpriteRef.current = el;
        }}
        texture={textureRef.current}
        width={GAME_FIELD_WIDTH}
        height={height}
        x={width / 2}
        y={height / 2}
        anchor={0.5}
        scale={{ x: scaleX, y: 1 }}
        zIndex={2}
      />
    )
  );
};
