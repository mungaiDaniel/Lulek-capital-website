import { createBrowserRouter, Navigate } from 'react-router-dom'
import Layout from './components/Layout'

// Every page is code-split: `lazy` loads the route module on first visit.
const page = (load: () => Promise<{ default: React.ComponentType }>) => ({
  lazy: async () => ({ Component: (await load()).default }),
})

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, ...page(() => import('./pages/Home')) },
      { path: 'services', ...page(() => import('./pages/Services')) },
      { path: 'services/:slug', ...page(() => import('./pages/ServiceDetail')) },
      { path: 'diaspora', ...page(() => import('./pages/Diaspora')) },
      { path: 'services/diaspora-liaison', element: <Navigate to="/diaspora" replace /> },
      { path: 'tools', ...page(() => import('./pages/Tools')) },
      { path: 'about', ...page(() => import('./pages/About')) },
      { path: 'team', ...page(() => import('./pages/Team')) },
      { path: 'insights', ...page(() => import('./pages/Insights')) },
      { path: 'privacy', ...page(() => import('./pages/Privacy')) },
      { path: 'terms', ...page(() => import('./pages/Terms')) },
      { path: 'complaints', ...page(() => import('./pages/Complaints')) },
      { path: 'contact', ...page(() => import('./pages/Contact')) },
      // Old URLs
      { path: 'solutions', element: <Navigate to="/services" replace /> },
      { path: 'approach', element: <Navigate to="/about" replace /> },
      { path: '*', ...page(() => import('./pages/NotFound')) },
    ],
  },
])
