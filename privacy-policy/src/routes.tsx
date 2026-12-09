import { createBrowserRouter } from 'react-router';
import { PrivacyPolicyGaming } from './components/PrivacyPolicyGaming';

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: '/',
    element: <PrivacyPolicyGaming />,
  },
  {
    path: '*',
    element: <PrivacyPolicyGaming />,
  },
]);