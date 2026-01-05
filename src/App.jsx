import React from "react";
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Pastes from "./components/Pastes";
import Viewpaste from "./components/Viewpaste";
const router=createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div className="flex flex-col gap-2" >
        <Navbar />
        <Home />
      </div>

    },
    {
      path:"/pastes",
      element:
      <div>
        <Navbar />
        <Pastes  />
      </div>
    },
    {
      path:"/pastes/:id",
      element:
      <div>
        <Navbar />
        <Viewpaste/>
      </div>
    }
  ]
)
function App() {
  return (
  <RouterProvider router={router}>
  </RouterProvider>
  )
}

export default App;
