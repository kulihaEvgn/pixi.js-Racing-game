import { Suspense } from 'react';
import { Loader } from './Loader.tsx';

interface IProps {
  children: React.ReactNode;
}

export const SuspenseLoading = ({ children }: IProps) => {
  return <Suspense fallback={<Loader />}>{children}</Suspense>;
};
