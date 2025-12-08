import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/main.scss'
import { RouterProvider } from 'react-router'
import { router } from './routes/routes.tsx'
import { MedicineContextProvider } from './Context/orderContextProvider'

createRoot(document.getElementById('root')!).render(
  <MedicineContextProvider>
    <RouterProvider router={router}/>
  </MedicineContextProvider>
)
