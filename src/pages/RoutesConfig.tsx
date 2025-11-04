import { FC } from 'react'
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/features/Layout/Layout'
import { AppRoutes } from '@/shared/constants/routes'
import { Campaign } from './Campaign/Campaign'
import { Channels } from './Channels/Channels'
import { Home } from './Home/Home'
import { Leaderboard } from './Leaderboard/Leaderboard'
import { Profile } from './Profile/Profile'
import { Referral } from './Referral/Referral'
import { Settings } from './Settings/Settings'
import { Task } from './Task/Task'
import { UserTasks } from './UserTasks/UserTasks'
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
    path: AppRoutes.Channels,
    element: (
      <Layout>
        <Channels />
      </Layout>
    ),
  },
  {
    path: AppRoutes.Task,
    element: (
      <Layout>
        <Task />
      </Layout>
    ),
  },
  {
    path: AppRoutes.Leaderboard,
    element: (
      <Layout>
        <Leaderboard />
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
    path: AppRoutes.UserTasks,
    element: (
      <Layout>
        <UserTasks />
      </Layout>
    ),
  },
  {
    path: AppRoutes.Campaign,
    element: (
      <Layout>
        <Campaign />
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
