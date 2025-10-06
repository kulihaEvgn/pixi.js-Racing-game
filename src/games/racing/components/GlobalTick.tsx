import { type IGlobalTickProps, useGlobalTick } from '@/games/racing/lib/ticks/useGlobalTick.ts';

export const GlobalTick = (props: IGlobalTickProps) => {
  useGlobalTick(props);

  return null;
};
