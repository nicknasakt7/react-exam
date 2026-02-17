import { createBrowserRouter } from 'react-router';
import Mainlayout from '../layouts/Mainlayout';
import HomePage from '../pages/HomePage';

import RegisterPage from '../pages/RegisterPage';
import LoginPage from '../pages/LoginPage';

import NotFoundPage from '../components/Not-foundPage';
import HealthRecord from '../pages/HealthRecord';
import CreateHealthRecordPage from '../pages/CreateHealthRecordPage';
import { loadRecord } from '../loaders/health.loader';

import PublicRoute from '../layouts/PublicRoute';
import EditeHealthRecord from '../pages/EditeHealthRecord';
import ProtectedeRoute from '../layouts/ProtectedRoute';

// import { loadMe } from '../loaders/user.loader';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Mainlayout,
    // loader: loadMe,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'auth',
        children: [
          {
            Component: PublicRoute,
            children: [
              { path: 'register', element: <RegisterPage /> },
              { path: 'login', element: <LoginPage /> },
            ],
          },
        ],
      },
      {
        path: 'health-records',

        children: [
          {
            index: true,
            loader: loadRecord,
            element: (
              <ProtectedeRoute>
                <HealthRecord />
                //{' '}
              </ProtectedeRoute>
            ),
          },
          {
            path: 'create',
            element: <CreateHealthRecordPage />,
          },
          {
            path: ':id/edit',
            element: <EditeHealthRecord />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
