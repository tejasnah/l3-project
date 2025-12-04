import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/main.scss'
import { RouterProvider } from 'react-router'
import { router } from './routes/routes.tsx'

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>
)
