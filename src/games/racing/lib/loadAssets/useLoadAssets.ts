import retrovaveBg from '@/assets/retrovaveBg.jpg';
import road from '@/assets/road.jpg';
import userCar from '@/assets/userCar.png';
import enemyCar from '@/assets/enemyCar.png';
import Coin from '@/assets/icon/bitcoin.svg';
import Speed from '@/assets/icon/speed.svg';
import Heart from '@/assets/icon/heart.svg';
import { useLoadTexture } from './useLoadTexture.ts';

export const useLoadAssets = () => {
  const { textureRef: grassTextureRef, isLoading: isLoadingGrass } = useLoadTexture(retrovaveBg);
  const { textureRef: roadTextureRef, isLoading: isLoadingRoad } = useLoadTexture(road);
  const { textureRef: carTextureRef, isLoading: isLoadingCar } = useLoadTexture(userCar);
  const { textureRef: enemyTextureRef, isLoading: isLoadingEnemy } = useLoadTexture(enemyCar);
  const { textureRef: coinTextureRef, isLoading: isLoadingCoin } = useLoadTexture(Coin);
  const { textureRef: speedTextureRef, isLoading: isLoadingSpeed } = useLoadTexture(Speed);
  const { textureRef: heartTextureRef, isLoading: isLoadingHeart } = useLoadTexture(Heart);

  const isLoadingAssets =
    isLoadingSpeed ||
    isLoadingGrass ||
    isLoadingRoad ||
    isLoadingCar ||
    isLoadingEnemy ||
    isLoadingCoin ||
    isLoadingHeart;

  return {
    isLoadingAssets,
    grassTextureRef,
    roadTextureRef,
    carTextureRef,
    enemyTextureRef,
    coinTextureRef,
    speedTextureRef,
    heartTextureRef,
  };
};
