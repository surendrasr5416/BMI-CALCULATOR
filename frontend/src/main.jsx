import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Bmicalculator from './component/Bmicalculator/Bmicalculator.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Bmicalculator />
  </StrictMode>,
)
