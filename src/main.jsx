
import React from 'react'
import CreateTrip from './create-trip/index.jsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/custom/Header.jsx'
import { Toaster } from 'sonner'

const router = createBrowserRouter([
  { path:'/' , 
    element:<App/>

  },
  {
    path:'/create-trip',
    element:<CreateTrip />
  }
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Header />
    <Toaster />
    <RouterProvider router={router} />
  </React.StrictMode>,
)
