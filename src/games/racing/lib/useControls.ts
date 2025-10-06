import { useCallback, useEffect, useState } from 'react';
import { type DirectionT } from 'shared';

const DIRECTION_KEYS: Record<string, DirectionT> = {
  KeyA: 'LEFT',
  KeyD: 'RIGHT',
  KeyW: 'UP',
  KeyS: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
};

interface IProps {
  handleSpace?: () => void;
}

export const useControls = ({ handleSpace }: IProps) => {
  const [heldDirection, setHeldDirection] = useState<DirectionT[]>([]);

  const heldKey = useCallback(
    (code: string, isKeyDown: boolean) => {
      if (code === 'Space') handleSpace?.();

      const direction = DIRECTION_KEYS[code];
      if (!direction) return;

      setHeldDirection((prev) => {
        if (isKeyDown) return prev.includes(direction) ? prev : [direction, ...prev];
        return prev.filter((dir) => dir !== direction);
      });
    },
    [handleSpace]
  );

  const addDirection = useCallback((direction: DirectionT) => {
    setHeldDirection((prev) => (prev.includes(direction) ? prev : [direction, ...prev]));
  }, []);

  const removeDirection = useCallback((direction: DirectionT) => {
    setHeldDirection((prev) => prev.filter((dir) => dir !== direction));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => heldKey(event.code, true);
    const handleKeyUp = (event: KeyboardEvent) => heldKey(event.code, false);

    const handlePointerDown = (event: PointerEvent) => {
      const screenCenterX = window.innerWidth / 2;

      // Нажатие на левую часть экрана
      if (event.clientX < screenCenterX) addDirection('LEFT');
      // Нажатие на правую часть экрана
      else addDirection('RIGHT');
    };

    const handlePointerUp = () => {
      // Убираем направления при отпускании
      removeDirection('LEFT');
      removeDirection('RIGHT');
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [heldKey, addDirection, removeDirection]);

  return { heldDirection };
};
