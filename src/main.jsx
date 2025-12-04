import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home_page from './pages/home_page.jsx'
import About_page from './pages/about_page.jsx'
import Portfolio from './pages/portfolio_page.jsx'
import Service_page from './pages/Service_page.jsx'
import Blog_page from './pages/Blog_page.jsx'
import Contact_page from './pages/Contact_page.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home_page />} />
      <Route path="about" element={<About_page />} />
      <Route path="Portfolios" element={<Portfolio />} />
      <Route path="Services" element={<Service_page />} />
      <Route path="Blog" element={<Blog_page />} />
      <Route path="Contact" element={<Contact_page />} />
    </Routes>
  </BrowserRouter>
)
