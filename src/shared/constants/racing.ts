import { type GameObjectTypeT, GameStatusE } from '@/shared';

export const DEFAULT_GAME_SPEED = 10;
export const MAX_GAME_SPEED = 20;
export const MIN_GAME_SPEED = 0;
export const GAME_FIELD_WIDTH = 600;
export const COLLISION_TIMEOUT = 200;

export const PLAYER_CAR_WIDTH = 65;
export const PLAYER_CAR_HEIGHT = 120;
export const PLAYER_CAR_MAX_ANGLE = 0.3;
export const PLAYER_CAR_ANGLE_SPEED = 0.07;
export const PLAYER_CAR_MOVE_SPEED = 7;
export const PLAYER_LIFE_COUNT = 3;

export const ENEMY_CAR_WIDTH = 70;
export const ENEMY_CAR_HEIGHT = 120;
export const ENEMY_CARS_LIMIT = 10;
export const ENEMY_CAR_MIN_SPEED = 5;
export const ENEMY_CAR_MAX_SPEED = 2;

export const COIN_WIDTH = 40;
export const COIN_HEIGHT = 40;
export const COIN_LIMIT = 8;

export const SPEED_BOOST_WIDTH = 70;
export const SPEED_BOOST_HEIGHT = 70;
export const SPEED_BOOST_LIMIT = 1;
export const SPEED_BOOST_DURATION = 5000;

export const SPAWN_OBJECTS_CONFIG = [
  { gameObjectType: 'enemy' as GameObjectTypeT, objectLimit: ENEMY_CARS_LIMIT, frequency: 500 },
  { gameObjectType: 'coin' as GameObjectTypeT, objectLimit: COIN_LIMIT, frequency: 1000 },
  { gameObjectType: 'speedBoost' as GameObjectTypeT, objectLimit: SPEED_BOOST_LIMIT, frequency: 500 },
];

export const DEFAULT_GAME_CONFIG = {
  status: 'PAUSED' as GameStatusE,
  speed: DEFAULT_GAME_SPEED,
  spawnObjectsConfig: SPAWN_OBJECTS_CONFIG,

  playerLife: PLAYER_LIFE_COUNT,
  coinCount: 0,
  distance: 0,

  isGameOver: false,
  isStartGame: false,
  isSpeedBoostActive: false,
  isCollision: false,
};

export type GameConfigT = typeof DEFAULT_GAME_CONFIG;
