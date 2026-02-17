import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import  House  from './pages/House.jsx'
import Industry from './pages/Industry.jsx'
import NotFound from './pages/NotFound.jsx'

const router = createBrowserRouter([
  {path:'/', element:<App />},
  {path:'/house',element:<House />},
  {path:'/industry', element:<Industry />},
  {path:'*', element:<NotFound />}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
