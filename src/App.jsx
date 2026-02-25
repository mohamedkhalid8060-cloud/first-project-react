import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './component/About'
import Portfolio from './component/Portfolio'
import Contact from './component/Contact'
import Layout from './component/Layout'
import Home from './component/Home'

const routes = createBrowserRouter([
  { path: '/', element: <Layout />, children: [
    {path: '/', element: <Home />},
    {path: '/about', element: <About />},
    {path: '/portfolio', element: <Portfolio />},
    {path: '/contact', element: < Contact />}
]},
  
])

export default function App() {
  return <>
      
      <RouterProvider router={routes} />
    </>
  
}



