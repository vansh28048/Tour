import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Home } from "./pages/Home"
import { AboutUs } from "./pages/AboutUs"
import { Domestic } from "./pages/Domestic"
import { International } from "./pages/International"
import { Place } from "./pages/Place"
import { Packages } from "./pages/Packages"
import { Contactus } from "./pages/Contactus"
import { AppLayout } from ".//components/Layouts/AppLayout"

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "AboutUs",
        element: <AboutUs />,
      },
      {
        path: "Domestic",
        element: <Domestic />,
      },
      {
        path: "International",
        element: <International />,
      }, 
      {
        path: "Place",
        element: <Place />,
      },
      {
        path: "Packages",
        element: <Packages />,
      },
      {
        path: "Contactus",
        element: <Contactus />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router}> </RouterProvider>;
  
}

export default App
