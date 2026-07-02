import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Home from './routes/Home'
import MathHub from './routes/MathHub'
import Topic from './routes/Topic'
import Game from './routes/Game'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/math', element: <MathHub /> },
  { path: '/math/percentages', element: <Topic /> },
  { path: '/math/percentages/play', element: <Game /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
