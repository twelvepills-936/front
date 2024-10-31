import { FC } from 'react'
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import { AppRoutes } from '@/shared/constants/routes'
import { Home } from './Home/Home'
import { Profile } from './Profile/Profile'
import { SubmitProject } from './SubmitProject/SubmitProject'
import { Referral } from './Referral/Referral'
import { Settings } from './Settings/Settings'
import { Wallet } from './Wallet/Wallet'

const baseNavigate = <Navigate to={AppRoutes.Home} />

const routes = createBrowserRouter([
  {
    path: AppRoutes.Home,
    element: <Home />,
  },

  {
    path: AppRoutes.Referral,
    element: <Referral />,
  },
  {
    path: AppRoutes.Settings,
    element: <Settings />,
  },
  {
    path: AppRoutes.Wallet,
    element: <Wallet />,
  },
  {
    path: AppRoutes.Profile,
    element: <Profile />,
  },
  {
    path: AppRoutes.SubmitProject,
    element: <SubmitProject />,
  },
  {
    path: '*',
    element: baseNavigate,
  },
])

export const RoutesConfig: FC = () => {
  return <RouterProvider router={routes} />
}
