import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { CrawlerProvider } from './context/CrawlerContext'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CrawlerProvider>
          <App />
        </CrawlerProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
