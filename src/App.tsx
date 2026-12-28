import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/layout/Layout.tsx'
import { PageSkeleton } from './components/common/Skeletons.tsx'
import ErrorPage from './pages/ErrorPage.tsx'

const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default })

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    HydrateFallback: PageSkeleton,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, lazy: page(() => import('./pages/HomePage.tsx')) },
          { path: 'shop', lazy: page(() => import('./pages/ShopPage.tsx')) },
          { path: 'collections', lazy: page(() => import('./pages/CollectionsPage.tsx')) },
          { path: 'product/:slug', lazy: page(() => import('./pages/ProductPage.tsx')) },
          { path: 'bag', lazy: page(() => import('./pages/BagPage.tsx')) },
          { path: 'saved', lazy: page(() => import('./pages/SavedPage.tsx')) },
          { path: 'checkout', lazy: page(() => import('./pages/CheckoutPage.tsx')) },
          { path: 'checkout/complete', lazy: page(() => import('./pages/CompletePage.tsx')) },
          { path: 'account', lazy: page(() => import('./pages/AccountPage.tsx')) },
          { path: 'help/:topic', lazy: page(() => import('./pages/HelpPage.tsx')) },
          { path: '*', lazy: page(() => import('./pages/NotFoundPage.tsx')) },
        ],
      },
    ],
  },
])

export const App = () => <RouterProvider router={router} />
