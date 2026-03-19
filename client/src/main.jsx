import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthFlowProvider } from './context/AuthFlowContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthFlowProvider>
        <App />
      </AuthFlowProvider>
    </BrowserRouter>
  </StrictMode>,
)
