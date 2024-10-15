import { FC } from 'react'
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import { AppRoutes } from '@/shared/constants/routes'
import { Home } from './Home/Home'

const baseNavigate = <Navigate to={AppRoutes.Home} />

const routes = createBrowserRouter([
  {
    path: AppRoutes.Home,
    element: <Home />,
  },
  {
    path: '*',
    element: baseNavigate,
  },
])

export const RoutesConfig: FC = () => {
  return <RouterProvider router={routes} />
}
