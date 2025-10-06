import s from './racingGame.module.scss';
import { useCallback } from 'react';
import { Application, extend } from '@pixi/react';
import { Container, Graphics, Sprite, Text, Texture, TilingSprite } from 'pixi.js';
import { useSizes } from './lib/useSizes';

import { UserCar } from './components/UserCar';
import { Road } from './components/Road';
import { Button, DEFAULT_GAME_CONFIG, GameStatusE, Loader, PLAYER_CAR_HEIGHT, SPAWN_OBJECTS_CONFIG } from 'shared';
import { Background } from './components/Background';
import { Spawner } from './components/Spawner';

import { useLoadAssets } from './lib/loadAssets/useLoadAssets';
import { useGameRefs } from './lib/useGameRefs';
import { GameBar } from './components/interface/gameBar/GameBar';
import { useCollision } from './lib/useCollision';
import { useControls } from './lib/useControls';
import { GlobalTick } from './components/GlobalTick';
import { useCreateGameObjects } from './lib/useCreateGameObjects';
import { useRenderTrigger } from '@/games/racing/lib/useRenderTrigger';

extend({
  Container,
  Graphics,
  Sprite,
  Texture,
  TilingSprite,
  Text,
});

export const RacingGame = () => {
  const { triggerRender } = useRenderTrigger();

  const sizes = useSizes();
  const assets = useLoadAssets();
  const { backgroundSpriteRef, roadSpriteRef, userCarSpriteRef, gameObjectsRef, gameConfigRef, distanceTextRef } =
    useGameRefs();

  const isStartGame = gameConfigRef.current.status === GameStatusE.playing;
  const isGameOver = gameConfigRef.current.status === GameStatusE.ended;

  const { createGameObject } = useCreateGameObjects({
    coinTextureRef: assets.coinTextureRef,
    enemyCarTextureRef: assets.enemyTextureRef,
    speedBoostTextureRef: assets.speedTextureRef,
  });

  const onReStartGame = useCallback(() => {
    gameConfigRef.current = {
      ...DEFAULT_GAME_CONFIG,
      status: GameStatusE.playing,
    };

    if (userCarSpriteRef.current) {
      userCarSpriteRef.current.x = sizes.width / 2;
      userCarSpriteRef.current.y = sizes.height - PLAYER_CAR_HEIGHT;
    }

    triggerRender();
  }, [gameConfigRef, sizes.height, sizes.width, triggerRender, userCarSpriteRef]);

  const { heldDirection } = useControls({});
  const { handleCollision } = useCollision({
    gameConfigRef,
    triggerRender,
  });

  if (assets.isLoadingAssets) return <Loader />;

  return (
    <section className={s.container}>
      <div className={`w-full h-full`}>
        <Application resizeTo={window} background='#1074bb' resolution={1}>
          <GameBar
            {...sizes}
            gameConfigRef={gameConfigRef}
            heartTextureRef={assets.heartTextureRef}
            coinTextureRef={assets.coinTextureRef}
            distanceTextRef={distanceTextRef}
          />

          <Background {...sizes} textureRef={assets.grassTextureRef} backgroundSpriteRef={backgroundSpriteRef} />
          <Road {...sizes} textureRef={assets.roadTextureRef} roadSpriteRef={roadSpriteRef} />
          <UserCar {...sizes} textureRef={assets.carTextureRef} userCarSpriteRef={userCarSpriteRef} />

          <Spawner
            {...sizes}
            isStartGame={isStartGame}
            gameOver={isGameOver}
            onCollision={handleCollision}
            gameConfigRef={gameConfigRef}
            playerSpriteRef={userCarSpriteRef}
            gameObjectsRef={gameObjectsRef}
            spawnObjectsConfig={SPAWN_OBJECTS_CONFIG}
            createGameObject={createGameObject}
          />

          <GlobalTick
            {...sizes}
            userCarSpriteRef={userCarSpriteRef}
            backgroundSpriteRef={backgroundSpriteRef}
            roadSpriteRef={roadSpriteRef}
            distanceTextRef={distanceTextRef}
            isStartGame={isStartGame}
            isGameOver={isGameOver}
            gameConfigRef={gameConfigRef}
            heldDirection={heldDirection}
          />
        </Application>
      </div>

      {!isStartGame && !isGameOver && (
        <Button
          size={'lg'}
          className='absolute bottom-30 left-1/2 transform -translate-x-1/2 w-1/2 h-15 '
          onClick={onReStartGame}
        >
          Start Game
        </Button>
      )}
      {isGameOver && (
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 text-2xl font-bold p-2 w-full text-center bg-black/90'>
          <h2 className='text-red-600 mb-2 text-2xl'>Game Over</h2>
          <p className='text-white font-mono text-xl'>Score: {gameConfigRef.current.coinCount}</p>
          <p className='text-white font-mono text-xl'>Distance: {Math.round(gameConfigRef.current.distance)}m</p>
        </div>
      )}

      {isGameOver && (
        <Button
          size={'lg'}
          className='absolute bottom-15 left-1/2 transform -translate-x-1/2 w-1/2'
          onClick={onReStartGame}
        >
          Restart
        </Button>
      )}
    </section>
  );
};
