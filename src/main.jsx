import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from './App.jsx'
import AboutMe from './components/AboutMe.jsx';
import ProjectDetailCard from './components/ProjectDetailCard.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<App/>}></Route>
    <Route path='/about-me' element={<AboutMe/>}></Route>
    <Route path='/projects/:name/:count' element={<ProjectDetailCard/>}></Route>
  </Routes>
    </BrowserRouter>,
)
