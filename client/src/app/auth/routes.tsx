import { ROUTE_URL } from '@/constant/routes.const';
import { createBrowserRouter } from 'react-router';
import { lazy } from 'react';
import InstaceListApp from '@/components/ec2_instace/instace/instace.list';


const PageNotFound = lazy(() => import('./PageNotFound/PageNotFound'));

const RoutesApp = createBrowserRouter([
  {
    path: ROUTE_URL.HOME,
    element: <InstaceListApp />,
  },
  {
    path: ROUTE_URL.UNDEFINED,
    element: <PageNotFound />,
  },
]);

export default RoutesApp;
