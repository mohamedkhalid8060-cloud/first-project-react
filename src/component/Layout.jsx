import React from 'react'
import Footer from '../supcomponent/Footer'
import Navbar from '../supcomponent/Navbar'
import { Outlet } from 'react-router-dom'
import Portfolio from './Portfolio'


export default function Layout() {
  return <>
  <Navbar />
  <Outlet />
  <Footer />



  
  
  </>
    
  
}
