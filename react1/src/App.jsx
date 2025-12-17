import React from 'react'
import {createBrowserRouter, RouterProvider}from 'react-router-dom'
import Layout from './componant/Layout/Layout'
import Home from './componant/Home/Home'
import About from './componant/About/About'
import Portfolio from './componant/Portfolio/Portfolio'
import Contact from './componant/Contact/Contact'

export default function App() {
  let routes=createBrowserRouter([
    {path:'',element:<Layout/>,children:[
      {path:'',element:<Home/>},
      {path:'home',element:<Home/>},
      {path:'about',element:<About/>},
      {path:'portfolio',element:<Portfolio/>},
      {path:'contact',element:<Contact/>},
    
    ]}
  
  
  ])
  return (
    <div>
      
<RouterProvider router={routes}></RouterProvider>

    </div>
  )
}
