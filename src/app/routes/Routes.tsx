import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { useMemo } from 'react';
import { MainLayout } from '../../layouts';

import RacingGamePage from '../../pages/racingGame';

export const Routes = () => {
  const routes = useMemo(() => {
    return createBrowserRouter([
      {
        Component: MainLayout,
        children: [{ index: true, element: <RacingGamePage /> }],
      },
    ]);
  }, []);

  return <RouterProvider router={routes} />;
};
