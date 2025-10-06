import { SuspenseLoading } from '../../shared';
import { lazy } from 'react';

const RacingGamePage = lazy(() => import('./RacingGamePage'));

const Index = () => {
  return (
    <SuspenseLoading>
      <RacingGamePage />
    </SuspenseLoading>
  );
};
export default Index;
