import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="flex flex-col min-h-screen bg-gray-500 text-white">
      <Header />
      <div className="grow"> <App/> </div>
      <Footer />
    </div>
  </StrictMode>,
)
