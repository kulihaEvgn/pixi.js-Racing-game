import { useEffect, useRef, useState } from 'react';
import { PhysicsWorld } from './physics/physicsWorld';
import * as p2 from 'p2';
import type { Sprite } from 'pixi.js';

export const usePhysics = (sizes: { width: number; height: number }, userCarRef: React.RefObject<Sprite>) => {
  const [physicsWorld] = useState(() => new PhysicsWorld());
  const carBodyRef = useRef<p2.Body | null>(null);
  const bordersRef = useRef<{ left: p2.Body | null; right: p2.Body | null }>({ left: null, right: null });
  const lastTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number>(0);

  // Инициализация физического мира и создание тел
  useEffect(() => {
    // Создаем физическое тело для машины игрока
    if (userCarRef.current) {
      const carWidth = 60; // Ширина машины в пикселях
      const carHeight = 100; // Высота машины в пикселях

      // Создаем физическое тело для машины
      carBodyRef.current = physicsWorld.createCarBody(
        sizes.width / 2, // Начальная позиция X
        sizes.height - carHeight / 2, // Начальная позиция Y
        carWidth,
        carHeight
      );

      // Создаем границы дороги
      const borderThickness = 50;
      bordersRef.current.left = physicsWorld.createBorder(
        borderThickness / 2,
        sizes.height / 2,
        borderThickness,
        sizes.height * 2
      );

      bordersRef.current.right = physicsWorld.createBorder(
        sizes.width - borderThickness / 2,
        sizes.height / 2,
        borderThickness,
        sizes.height * 2
      );
    }

    // Функция обновления физики
    const updatePhysics = (time: number) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = time;
      }

      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;

      // Обновляем физический мир
      physicsWorld.update(deltaTime);

      // Запрашиваем следующий кадр анимации
      animationFrameRef.current = requestAnimationFrame(updatePhysics);
    };

    // Запускаем цикл обновления физики
    animationFrameRef.current = requestAnimationFrame(updatePhysics);

    // Очистка при размонтировании
    return () => {
      cancelAnimationFrame(animationFrameRef.current);

      // Удаляем тела из физического мира
      if (carBodyRef.current) {
        physicsWorld.world.removeBody(carBodyRef.current);
      }

      if (bordersRef.current.left) {
        physicsWorld.world.removeBody(bordersRef.current.left);
      }

      if (bordersRef.current.right) {
        physicsWorld.world.removeBody(bordersRef.current.right);
      }
    };
  }, [sizes, userCarRef]);

  return {
    physicsWorld,
    carBody: carBodyRef.current,
  };
};
