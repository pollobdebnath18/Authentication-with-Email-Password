import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './components/Home/Home.jsx';
import Root from './LayOut/Root.jsx'
import Login from './components/Login/Login.jsx'
import Register from './components/Register/Register.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router';

const router = createBrowserRouter([
  {
    path:'/',
    Component:Root,
    children:[
      {
        index:true,
        Component: Home,
      },
      {
        path:'/login',
        Component:Login,
      },
      {
        path:'/register',
        Component:Register,
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
