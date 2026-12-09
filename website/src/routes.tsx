import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogPost1 } from './components/BlogPost1';
import { BlogPost2 } from './components/BlogPost2';
import { BlogPost3 } from './components/BlogPost3';
import { Home } from './components/Home';
import { Builds } from './components/Builds';
import { BuildDetails } from './components/BuildDetails';
import { Customize } from './components/Customize';
import { OrderForm } from './components/OrderForm';
import { OrderTracking } from './components/OrderTracking';
import { Gallery } from './components/Gallery';
import { ProfileGaming } from './components/ProfileGaming';
import { EditProfileGaming } from './components/EditProfileGaming';
import { LoginGaming } from './components/LoginGaming';
import { SignUpGaming } from './components/SignUpGaming';
import { ForgotPasswordGaming } from './components/ForgotPasswordGaming';
import { PrivacyPolicyGaming } from './components/PrivacyPolicyGaming';
import { TermsGaming } from './components/TermsGaming';
import { SupportGaming } from './components/SupportGaming';

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/blog',
    element: <Blog />,
  },
  {
    path: '/blog/1',
    element: <BlogPost1 />,
  },
  {
    path: '/blog/2',
    element: <BlogPost2 />,
  },
  {
    path: '/blog/3',
    element: <BlogPost3 />,
  },
  {
    path: '/login',
    element: <LoginGaming />,
  },
  {
    path: '/signup',
    element: <SignUpGaming />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPasswordGaming />,
  },
  {
    path: '/app',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'builds', element: <Builds /> },
      { path: 'build/:id', element: <BuildDetails /> },
      { path: 'customize/:id', element: <Customize /> },
      { path: 'order/:id', element: <OrderForm /> },
      { path: 'tracking', element: <OrderTracking /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'profile', element: <ProfileGaming /> },
      { path: 'edit-profile', element: <EditProfileGaming /> },
      { path: 'privacy-policy', element: <PrivacyPolicyGaming /> },
      { path: 'terms', element: <TermsGaming /> },
      { path: 'support', element: <SupportGaming /> },
    ],
  },
]);