import { GAME_FIELD_WIDTH, type GameConfigT } from 'shared';
import { type RefObject } from 'react';
import type { Texture, Text } from 'pixi.js';

const iconPadding = 35;
const iconSize = 28;

interface IProps {
  width: number;
  leftBorder: number;
  rightBorder: number;
  gameConfigRef: RefObject<GameConfigT>;

  heartTextureRef: RefObject<Texture | null>;
  coinTextureRef: RefObject<Texture | null>;

  distanceTextRef: RefObject<Text | null>;
}

export const GameBar = ({
  gameConfigRef,
  heartTextureRef,
  coinTextureRef,
  leftBorder,
  width,
  rightBorder,
  distanceTextRef,
}: IProps) => {
  const coinCount = gameConfigRef.current.coinCount;
  const playerLife = gameConfigRef.current.playerLife;
  const rightSide = Math.min(rightBorder, GAME_FIELD_WIDTH);

  return (
    <pixiContainer width={GAME_FIELD_WIDTH} height={40} x={leftBorder} y={0} zIndex={10}>
      <pixiGraphics
        x={0}
        y={0}
        width={width}
        height={50}
        draw={(ctx) => {
          ctx.clear();
          ctx.rect(0, 0, rightSide, 40);
          ctx.fill('rgba(59,59,59,0.6)');
        }}
      />
      {Array.from({ length: playerLife }, (_, index) => index + 1).map(
        (index) =>
          heartTextureRef.current && (
            <pixiSprite
              key={index}
              texture={heartTextureRef.current}
              width={iconSize}
              height={iconSize}
              x={rightSide - iconPadding * index}
              y={20}
              anchor={0.5}
            />
          )
      )}
      <pixiText
        ref={distanceTextRef}
        text={0}
        x={rightBorder / 2 - iconPadding}
        y={20}
        anchor={0.5}
        width={12}
        style={{ fill: '#ffffff', fontSize: 20, fontFamily: 'monospace' }}
        zIndex={10}
      />

      <pixiContainer>
        {coinTextureRef.current && (
          <pixiSprite
            texture={coinTextureRef.current}
            width={iconSize}
            height={iconSize}
            x={iconPadding}
            y={20}
            anchor={0.5}
          />
        )}
        <pixiText
          text={coinCount}
          x={iconPadding * 1.7}
          y={20}
          anchor={0.5}
          width={12}
          style={{ fill: '#ffffff', fontSize: 20, fontFamily: 'monospace' }}
        />
      </pixiContainer>
    </pixiContainer>
  );
};
