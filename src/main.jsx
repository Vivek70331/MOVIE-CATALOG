import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { CineverseProvider } from './context/CineverseContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CineverseProvider>
      <App />
    </CineverseProvider>
  </React.StrictMode>,
)