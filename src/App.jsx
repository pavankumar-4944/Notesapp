import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home.jsx'
import Archive  from './components/Archive';
import Bin from  "./components/Bin";
import Important from  "./components/Important";
import {Routes, Route} from "react-router-dom"

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/archive' element={<Archive />} />
      <Route path='/bin' element={<Bin />} />
      <Route path='/important' element={<Important />} />
    </Routes>
  );
}

export default App;
  
