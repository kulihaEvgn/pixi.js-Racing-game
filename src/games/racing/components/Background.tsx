import type { Texture, TilingSprite } from 'pixi.js';

interface IProps {
  width: number;
  height: number;
  textureRef: React.RefObject<Texture | null>;
  backgroundSpriteRef: React.RefObject<TilingSprite | null>;
}

export const Background = ({ width, height, textureRef, backgroundSpriteRef }: IProps) => {
  return (
    textureRef.current && (
      <pixiTilingSprite
        ref={(el) => {
          backgroundSpriteRef.current = el;
        }}
        texture={textureRef.current}
        width={width}
        height={height}
        x={width / 2}
        y={height / 2}
        anchor={0.5}
        scale={{ x: 1, y: 1 }}
        zIndex={1}
        tint='darkblue'
      />
    )
  );
};
