import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { AIAdoption } from './pages/AIAdoption';
import { Productivity } from './pages/Productivity';
import { TokenConsumption } from './pages/TokenConsumption';
import { ToolUsage } from './pages/ToolUsage';
import { APIContracts } from './pages/APIContracts';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true,            Component: Overview },
      { path: 'adoption',       Component: AIAdoption },
      { path: 'productivity',   Component: Productivity },
      { path: 'tokens',         Component: TokenConsumption },
      { path: 'tools',          Component: ToolUsage },
      { path: 'api-contracts',  Component: APIContracts },
    ],
  },
]);