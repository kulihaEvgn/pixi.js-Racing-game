import { Outlet } from 'react-router';

export const MainLayout = () => {
  return (
    <div className='w-full h-full'>
      <Outlet />
    </div>
  );
};
