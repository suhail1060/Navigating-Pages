import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from './Pages/Home.js';
import ProductsPage from './Pages/Products.js';
import RootLayout from './Pages/Root.js';
import ErrorPage from './Pages/Error.js';
import ProductsDetailsPage from './Pages/ProductsDetail.js';

// const routeDefinitions=createRoutesFromElements(
//   <Route>
//     <Route path="/" element={<HomePage/>}/>
//     <Route path="/products" element={<ProductsPage/>}/>
//   </Route>
// );

// const router=createBrowserRouter(routeDefinitions);

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement:<ErrorPage/>,
    children: [
      {index:true, element:<HomePage/>},
      { path: 'products', element: <ProductsPage /> },
      { path:'products/:productId', element:<ProductsDetailsPage/>}
    ]
  },
  
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
