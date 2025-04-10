import { FC } from 'react'
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/features/Layout/Layout'
import { AppRoutes } from '@/shared/constants/routes'
import { Home } from './Home/Home'
import { Profile } from './Profile/Profile'
import { Project } from './Project/Project'
import { Referral } from './Referral/Referral'
import { Settings } from './Settings/Settings'
import { Wallet } from './Wallet/Wallet'

const baseNavigate = <Navigate to={AppRoutes.Home} />

const routes = createBrowserRouter([
  {
    path: AppRoutes.Home,
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },

  {
    path: AppRoutes.Referral,
    element: (
      <Layout>
        <Referral />
      </Layout>
    ),
  },
  {
    path: AppRoutes.Settings,
    element: (
      <Layout>
        <Settings />
      </Layout>
    ),
  },
  {
    path: AppRoutes.Wallet,
    element: (
      <Layout>
        <Wallet />
      </Layout>
    ),
  },
  {
    path: AppRoutes.Profile,
    element: (
      <Layout>
        <Profile />
      </Layout>
    ),
  },
  {
    path: AppRoutes.Project,
    element: (
      <Layout>
        <Project />
      </Layout>
    ),
  },
  {
    path: '*',
    element: baseNavigate,
  },
])

export const RoutesConfig: FC = () => {
  return <RouterProvider router={routes} />
}
