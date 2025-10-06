import type { Texture } from 'pixi.js';

export interface ISize {
  width: number;
  height: number;
}

export interface IBorders {
  leftBorder: number;
  rightBorder: number;
}
export interface IXYPosition {
  x: number;
  y: number;
}
export type DirectionT = 'LEFT' | 'RIGHT' | 'UP' | 'DOWN' | undefined;

export type GameObjectTypeT = 'player' | 'enemy' | 'coin' | 'speedBoost' | 'obstacle';

export interface IGameObject {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: GameObjectTypeT;
  texture?: Texture | null;
}

export interface ISpawnObjectsConfig {
  gameObjectType: GameObjectTypeT;
  objectLimit: number;
  frequency: number;
}

export enum GameStatusE {
  playing = 'PLAYING',
  paused = 'PAUSED',
  ended = 'ENDED',
}
