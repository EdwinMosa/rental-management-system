import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./css/styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/*import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Properties from './pages/Properties.tsx'
import NotFoundPage from './pages/NotFountPage.tsx'

const router = createBrowserRouter([
  { path:"/",element:<App /> },
  { path:"/properties", element:<Properties /> },
  { path:"/*", element:<NotFoundPage /> }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
*/